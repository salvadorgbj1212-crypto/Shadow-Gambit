const cors = require('cors');
const express = require('express');
const pool = require('./db');
const argon2 = require('argon2');
const app = express();
const PORT = 3000;
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Shadow Gambit API funcionando.');
});
app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;

    // 1. Comprobar tipos
    if (
        typeof username !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    ) {
        return res.status(400).json({
            error: 'Los datos deben ser texto.'
        });
    }

    // 2. Comprobar campos vacíos
    if (!username.trim() || !email.trim() || !password) {
        return res.status(400).json({
            error: 'Todos los campos son obligatorios.'
        });
    }

    // 3. Limpiar datos
    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    // 4. Validar longitud
    if (cleanUsername.length < 3 || cleanUsername.length > 30) {
        return res.status(400).json({
            error: 'El nombre de usuario debe tener entre 3 y 30 caracteres.'
        });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    //5. Validar correo

    if (!emailRegex.test(cleanEmail)) {
        return res.status(400).json({
        error: 'El correo electrónico no es válido.'
    });
    }

    // 6. Validar contraseña
    if (password.length < 8 || password.length > 128) {
        return res.status(400).json({
        error: 'La contraseña debe tener entre 8 y 128 caracteres.'
    });
    }
    // 7. Consultar si el usuario ya existe
    try {
        const existingUser = await pool.query(
        'SELECT id FROM users WHERE username = $1 OR email = $2',
        [cleanUsername, cleanEmail]
    );

    // 8. Detectar usuarios duplicados
    if (existingUser.rows.length > 0) {
        return res.status(409).json({
            error: 'El nombre de usuario o correo electrónico ya está registrado.'
        });
    }

    // 9. Generar contraseña segura
    const passwordHash = await argon2.hash(password, {
        type: argon2.argon2id
    });
    const result = await pool.query(
    `INSERT INTO users (username, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, username, email, created_at`,
    [cleanUsername, cleanEmail, passwordHash]
    );
    return res.status(201).json({
    message: 'Usuario registrado correctamente.',
    user: result.rows[0]
    });
    } catch (error) {

    if (error.code === '23505') {
        return res.status(409).json({
            error: 'El nombre de usuario o correo electrónico ya está registrado.'
        });
    }

    console.error('Error al registrar usuario:', error);

    return res.status(500).json({
        error: 'Error interno del servidor.'
    });
}
    
});
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});