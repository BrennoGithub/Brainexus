
import jwt from 'jsonwebtoken';

export function autenticar(req, res, next) {

    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            mensagem: 'Autenticação necessária.'
        });
    }

    const token = authorization.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensagem: 'Token não informado.'
        });
    }

    try {

        const dados = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.usuario = dados;

        next();

    } catch (error) {

        return res.status(401).json({
            mensagem: 'Token inválido ou expirado.'
        });

    }
}


// VERIFICAR TIPO DE USUÁRIO
export function autorizar(...tiposPermitidos) {

    return (req, res, next) => {

        if (!req.usuario || !tiposPermitidos.includes(req.usuario.tipo)) {

            return res.status(403).json({
                mensagem: 'Você não tem permissão para acessar este recurso.'
            });

        }

        next();

    };

}
