const pool = require('./db');

async function testConnection() {
    try {
        const result = await pool.query(
            'SELECT current_database() AS database, NOW() AS server_time'
        );

        console.log('Conectado a PostgreSQL:', result.rows[0]);

    } catch (error) {
        console.error('Error de conexión:', error.message);

    } finally {
        await pool.end();
    }
}

testConnection();