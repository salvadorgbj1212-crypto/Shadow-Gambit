const argon2 = require('argon2');

async function test() {
    const password = 'PruebaTemporal123!';

    const hash = await argon2.hash(password, {
        type: argon2.argon2id
    });

    console.log('Hash generado:', hash);

    const verified = await argon2.verify(hash, password);

    console.log('Contraseña válida:', verified);
}

test();