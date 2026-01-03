import { Server } from 'http';
import mysql from 'mysql2/promise';
import app from './app';
import config from './app/config';

let server: Server;

export const db = mysql.createPool({
  host: config.DB_HOST,
  user: config.DB_USER,
  password: config.DB_PASSWORD,
  database: config.DB_NAME,
  port: Number(config.DB_PORT),
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
});

async function main() {
  try {
    const connection = await db.getConnection();
    console.log('Database connected successfully');
    connection.release();
    const PORT = config.PORT;
    server = app.listen(PORT, () => {
      console.log(`Example app listening on port ${PORT}`);
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

main();

process.on('unhandledRejection', err => {
  console.log(`unhandled rejection is detected, shutting...`, err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on('uncaughtException', () => {
  console.log(`unhandled rejection is detected, shutting...`);
  process.exit(1);
});
