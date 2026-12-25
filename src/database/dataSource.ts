import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import path from 'path';
import ShortUrl from '@models/ShortUrl';

dotenv.config();
const env = process.env;
const type = env.TYPEORM_CONNECTION || 'mysql';
if (type !== 'mysql' && type !== 'mariadb') {
    throw new Error('TYPEORM_CONNECTION must be mysql or mariadb');
}
const enabled = (value?: string) => value === 'true';
const entries = (value?: string) => value?.split(',').map(item => item.trim()).filter(Boolean);

export const dataSource = new DataSource({
    type,
    host: env.TYPEORM_HOST,
    port: env.TYPEORM_PORT ? Number(env.TYPEORM_PORT) : 3306,
    username: env.TYPEORM_USERNAME,
    password: env.TYPEORM_PASSWORD,
    database: env.TYPEORM_DATABASE,
    synchronize: enabled(env.TYPEORM_SYNCHRONIZE),
    logging: enabled(env.TYPEORM_LOGGING),
    entities: [ShortUrl],
    migrations: entries(env.TYPEORM_MIGRATIONS) || [path.join(__dirname, 'migrations', '*.{ts,js}')],
});
