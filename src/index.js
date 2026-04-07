import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import trackingRoutes from './routes/trackingRoutes.js';
import config from './config/config.js';

const app = express();

const allowedOrigins = [
  'https://trackear-schetots-projects.vercel.app',
  'https://trackear-git-main-schetots-projects.vercel.app',
  'http://localhost:4321'
];

const trackingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Demasiadas consultas realizadas. Intentá nuevamente en unos minutos.'
  }
});

app.disable('x-powered-by');

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json({ limit: '100kb' }));
app.use('/api/tracking', trackingLimiter, trackingRoutes);

app.get('/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'trackear-api',
    environment: config.NODE_ENV
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada'
  });
});

app.use((err, _req, res, _next) => {
  console.error('[UNHANDLED_ERROR]', err);

  res.status(500).json({
    error: 'Ocurrió un error interno en el servidor'
  });
});

app.listen(config.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${config.PORT}`);
});