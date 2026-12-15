require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const path = require('path')

const compression = require('compression')
const helmet = require('helmet')

const app = express()

// Trust reverse proxy so rate-limiting tracks real client IPs
app.set('trust proxy', 1)

// Security headers (CSP disabled to allow existing inline handlers & external media)
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
}))

// High-performance network compression (Gzip / Brotli)
app.use(compression())

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:3000,http://127.0.0.1:3000,https://campfire20.vercel.app')
    .split(',')
    .map(o => o.trim())
    .filter(Boolean)

if (process.env.VERCEL_URL) {
    allowedOrigins.push(`https://${process.env.VERCEL_URL}`)
}

app.use(cors({
    origin: (origin, cb) => {
        if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
        return cb(new Error('Not allowed by CORS'))
    },
    credentials: true
}))
app.use(express.json({ limit: '2mb' }))
app.use(express.urlencoded({ extended: true, limit: '2mb' }))

// Strip MongoDB operator keys ($ / .) from incoming payloads to prevent NoSQL injection
function sanitizeObject(obj) {
    if (!obj || typeof obj !== 'object') return obj
    if (Array.isArray(obj)) return obj.map(sanitizeObject)
    for (const key of Object.keys(obj)) {
        if (key.startsWith('$') || key.includes('.')) {
            delete obj[key]
        } else {
            obj[key] = sanitizeObject(obj[key])
        }
    }
    return obj
}

app.use((req, res, next) => {
    if (req.body) sanitizeObject(req.body)
    if (req.query) sanitizeObject(req.query)
    if (req.params) sanitizeObject(req.params)
    next()
})

// Serve frontend with no-cache headers to ensure immediate updates across all browsers
app.use(express.static(path.join(__dirname, '../public'), {
    maxAge: 0,
    etag: false,
    setHeaders: (res) => {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate')
        res.setHeader('Pragma', 'no-cache')
        res.setHeader('Expires', '0')
    }
}))

let dbConnectPromise = null
async function connectDB() {
    if (mongoose.connection.readyState === 1) return
    if (mongoose.connection.readyState !== 2) {
        dbConnectPromise = null
    }
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI environment variable is not set')
    }
    if (!dbConnectPromise) {
        dbConnectPromise = mongoose.connect(process.env.MONGO_URI, {
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000
        }).catch(err => {
            dbConnectPromise = null
            throw err
        })
    }
    return dbConnectPromise
}

// health check endpoint
app.get('/api/health', async (req, res) => {
    try {
        await connectDB()
        res.json({ ok: true, status: 'healthy', dbState: mongoose.connection.readyState })
    } catch (err) {
        res.status(500).json({ ok: false, status: 'unhealthy', dbState: mongoose.connection.readyState, msg: err.message })
    }
})

// Ensure MongoDB is connected before handling any API route
app.use('/api', async (req, res, next) => {
    try {
        await connectDB()
        next()
    } catch (err) {
        console.error('db connection failed:', err.message)
        res.status(500).json({ ok: false, msg: 'database connection failed: ' + err.message })
    }
})

// api routes
app.use('/api/auth',        require('./routes/auth'))
app.use('/api/anime',       require('./routes/anime'))
app.use('/api/watchlist',   require('./routes/watchlist'))
app.use('/api/messages',    require('./routes/messages'))
app.use('/api/friends',     require('./routes/friends'))
app.use('/api/admin',       require('./routes/admin'))
app.use('/api/suggestions', require('./routes/suggestions'))
app.use('/api/games',       require('./gaming/routes/games'))
app.use('/api/gamelist',    require('./gaming/routes/gamelist'))

// everything else serves the frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'))
})

// basic error handler
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ ok: false, msg: 'server error' })
})

const { startRankingScheduler } = require('./services/rankingUpdater')
const { startDailyTrendingCron } = require('./services/trendingSync')

const PORT = process.env.PORT || 3000

if (!process.env.VERCEL) {
    connectDB()
        .then(() => {
            console.log('mongodb connected')
            startRankingScheduler()
            startDailyTrendingCron()
            app.listen(PORT, () => {
                console.log(`campfire running → http://localhost:${PORT}`)
            })
        })
        .catch(err => {
            console.error('db connection failed:', err.message)
            process.exit(1)
        })
}

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err.message)
})

module.exports = app
