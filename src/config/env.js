import dotenv from 'dotenv';
dotenv.config();

export const env = {
  node: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  mongoUri: process.env.MONGO_URI || 'mongodb://root:example@localhost:27017/todo?authSource=admin',
  corsOrigin: process.env.CORS_ORIGIN || '*'
};