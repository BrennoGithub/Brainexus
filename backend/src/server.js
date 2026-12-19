import cursosRoutes from './routes/cursos.routes.js';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { db } from './config/database.js';
import authRoutes from './routes/auth.routes.js';
import { autenticar } from './middlewares/auth.middleware.js';

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200'
}));

app.use(express.json());


// ROTA INICIAL
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API Brainexus funcionando!'
    });
});


// AUTENTICAÇÃO
app.use('/api/auth', authRoutes);
app.use('/api/cursos', cursosRoutes);


// VERIFICAR USUÁRIO LOGADO
app.get('/api/auth/me', autenticar, async (req, res) => {

    try {

        const [usuarios] = await db.execute(
            `SELECT id_usuario, nome, email, tipo
             FROM usuario
             WHERE id_usuario = ?`,
            [req.usuario.id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        return res.json({
            usuario: usuarios[0]
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao consultar usuário.'
        });

    }

});


// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;

async function iniciarServidor() {

    try {

        const conexao = await db.getConnection();

        console.log('MySQL conectado com sucesso!');

        conexao.release();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor Brainexus rodando na porta ${PORT}`);
        });

    } catch (error) {

        console.error('Erro ao conectar ao MySQL:', error.message);

        process.exit(1);

    }

}

iniciarServidor();
