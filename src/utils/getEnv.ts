import { cleanEnv, str, port } from 'envalid';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export function getEnv() {
  return cleanEnv(process.env, {
    NODE_ENV: str({ default: 'development' }),
    PORT: port({ default: 3000 }),
    DATABASE_URL: str(),
  });
}
