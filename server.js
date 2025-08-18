const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Use variáveis de ambiente para a conexão com o banco de dados
const dbConfig = {
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    port: process.env.MYSQL_PORT
};

app.post('/register', async (req, res) => {
    const { nome, senha } = req.body;
    if (!nome || !senha) {
        return res.status(400).send('Nome ou senha ausentes.');
    }

    try {
        const hash = await bcrypt.hash(senha, 10);
        const connection = await mysql.createConnection(dbConfig);
        await connection.execute('INSERT INTO usuarios (nome, senha) VALUES (?, ?)', [nome, hash]);
        await connection.end();
        res.status(201).send('Usuário registrado com sucesso!');
    } catch (error) {
        console.error('Erro no registro:', error);
        res.status(400).send('Erro ao registrar usuário. Tente outro nome.');
    }
});

app.post('/login', async (req, res) => {
    const { nome, senha } = req.body;
    if (!nome || !senha) {
        return res.status(400).send('Nome ou senha ausentes.');
    }

    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM usuarios WHERE nome = ?', [nome]);
        await connection.end();

        if (rows.length === 0) {
            return res.status(401).send('Usuário não encontrado.');
        }

        const user = rows[0];
        const senhaCorreta = await bcrypt.compare(senha, user.senha);

        if (senhaCorreta) {
            return res.status(200).json({ message: `Olá ${nome}, você fez login corretamente!` });
        } else {
            return res.status(401).send('Senha incorreta.');
        }
    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).send('Erro no servidor.');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});