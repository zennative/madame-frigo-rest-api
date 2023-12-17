import { expressjwt } from 'express-jwt';

function jwt() {
    const { secret } = { "secret": process.env.JWT_SECRET_KEY };
    return expressjwt({ secret, algorithms: ['HS256'] }).unless({
        path: [
            // public routes that don't require authentication
            '/user/authenticate'
        ]
    });
}

export default jwt;