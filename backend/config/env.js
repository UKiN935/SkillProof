import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ST1 Coverage: node:url (fileURLToPath) and node:path (resolve, join)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

dotenv.config({ path: path.join(rootDir, '.env') });

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiPrefix: process.env.API_PREFIX || '/api',
  jwtSecret: process.env.JWT_SECRET || 'skillproof-dev-secret-key-st1',
  sessionTtlHours: parseInt(process.env.SESSION_TTL_HOURS || '24', 10),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  dataDir: path.resolve(rootDir, process.env.DATA_DIR || './backend/data')
};
