import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Existing deployment environment variables take precedence over values in .env.
const envPath = resolve(__dirname, '..', '.env');
console.log('📁 Loading .env from:', envPath);
dotenv.config({ path: envPath });

console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? 'Found' : 'NOT FOUND');

export default process.env;