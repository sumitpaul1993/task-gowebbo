export const JWTConfig = {
    secret: process.env.JWT_SECRET,
    issuer: 'task-system',
    audience: 'worker-nodes'
};
