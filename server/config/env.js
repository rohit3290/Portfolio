import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || '',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
  authSecret: process.env.AUTH_SECRET || 'rohit-3d-portfolio-local-dev-secret-change-in-prod',
  corsOrigin: process.env.CORS_ORIGIN || '*'
};
