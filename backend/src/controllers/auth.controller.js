
import { db } from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// CADASTRO DE ALUNO
export async function register(req, res) {

    try {

        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos.'
            });
        }

        if (senha.length < 8) {
            return res.status(400).json({
                mensagem: 'A senha deve ter pelo menos 8 caracteres.'
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const [usuarios] = await db.execute(
            'SELECT id_usuario FROM usuario WHERE email = ?',
            [emailNormalizado]
        );

        if (usuarios.length > 0) {
            return res.status(409).json({
                mensagem: 'Este e-mail já está cadastrado.'
            });
        }

        const senhaHash = await bcrypt.hash(senha, 12);

        await db.execute(
            `INSERT INTO usuario (nome, email, senha, tipo)
             VALUES (?, ?, ?, 'ALUNO')`,
            [nome.trim(), emailNormalizado, senhaHash]
        );

        return res.status(201).json({
            mensagem: 'Aluno cadastrado com sucesso!'
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao realizar cadastro.'
        });

    }
}


// LOGIN
export async function login(req, res) {

    try {

        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                mensagem: 'Informe o e-mail e a senha.'
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const [usuarios] = await db.execute(
            'SELECT * FROM usuario WHERE email = ?',
            [emailNormalizado]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const usuario = usuarios[0];

        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaValida) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id_usuario,
                tipo: usuario.tipo
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '2h'
            }
        );

        return res.status(200).json({

            mensagem: 'Login realizado com sucesso!',

            token,

            usuario: {
                id: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao realizar login.'
        });

    }

}
