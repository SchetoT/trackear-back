import dotenv from 'dotenv';

dotenv.config();

const config = {
  PORT: Number(process.env.PORT || 5000),
  NODE_ENV: process.env.NODE_ENV || 'development',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:4321',
  BUSPACK_TOKEN: process.env.BUSPACK_TOKEN || ''
};

if (!config.BUSPACK_TOKEN) {
  throw new Error('BUSPACK_TOKEN is not set in the environment variables');
}

export default config;