import app from './app';
import 'dotenv/config';
import { db } from './config/db';

const PORT = process.env.port || 3000;

async function startServer() {
    try {
        await db.query('SELECT 1')
        console.log('MYSQL connected successfully')
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    } catch (error) {
        console.error('Database connection failed', error)
    }
}

startServer()

