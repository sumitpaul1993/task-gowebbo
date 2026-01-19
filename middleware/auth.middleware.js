import { JWTConfig } from "../config/jwt.cofiig.js";
import { responseUnauthorizeErrorHelper } from "../helper/response.helper.js";
import jwt from 'jsonwebtoken'

export const AuthNodeMiddleware = async function (req, res, next) {
    const token = req.headers.authorization?.replace('Bearer ', '');
    // console.log(token)
    if (!token) return res.status(401).json(responseUnauthorizeErrorHelper())

    try {
        const payload = jwt.verify(token, JWTConfig.secret, {
            issuer: JWTConfig.issuer,
            audience: JWTConfig.audience
        });

        req.nodeId = payload.node_id;
        next();
    } catch (e){
        console.log(e)
        return res.status(401).json(responseUnauthorizeErrorHelper())
    }
}