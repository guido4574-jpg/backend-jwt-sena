import jwt from "jsonwebtoken";

const SECRET = "mi_clave_secreta_123";

export const verificarToken = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            error: "Token no proporcionado"
        });
    }

    try {

        const tokenLimpio = token.replace("Bearer ", "");

        const decoded = jwt.verify(
            tokenLimpio,
            SECRET
        );

        req.usuario = decoded;

        next();

    } catch (error) {

        return res.status(403).json({
            error: "Token inválido"
        });

    }

};
