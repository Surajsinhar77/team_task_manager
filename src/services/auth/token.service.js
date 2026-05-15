import ApiError from '../../utils/apiError.js';
import jwt from 'jsonwebtoken';

class TokenService {

    accessSecret = process.env.JWT_ACCESS_SECRET;
    refreshSecret = process.env.JWT_REFRESH_SECRET;
    accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN || '15m';
    refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

    parseDuration(duration) {
        const match = duration.match(/^(\d+)([smhd])$/);
        if (!match) {
            throw new ApiError(500, 'Invalid duration format');
        }
        const value = parseInt(match[1], 10);
        const unit = match[2];
        switch (unit) {
            case 's': return value * 1000;
            case 'm': return value * 60 * 1000;
            case 'h': return value * 60 * 60 * 1000;
            case 'd': return value * 24 * 60 * 60 * 1000;
            default: throw new ApiError(500, 'Invalid duration unit');
        }
    }

    generateAuthTokens(user) {
        const {_id, name, email } = user;
        const payload = { id: _id, name, email };

        if (!this.accessSecret || !this.refreshSecret) {
            throw new ApiError(500, 'JWT secrets are not configured');
        }

        const accessToken = jwt.sign(payload, this.accessSecret, { expiresIn: this.accessExpiresIn });
        const refreshToken = jwt.sign(payload, this.refreshSecret, { expiresIn: this.refreshExpiresIn });

        return {
            accessToken: {
                token: accessToken,
                expires: new Date(Date.now() + this.parseDuration(this.accessExpiresIn)),
            },
            refreshToken: {
                token: refreshToken,
                expires: new Date(Date.now() + this.parseDuration(this.refreshExpiresIn)),
            },
        };
    }

    verifyToken(token, secret = this.accessSecret) {
        if (!secret) {
            throw new ApiError(500, 'JWT secret is not configured');
        }
        return jwt.verify(token, secret);
    }

}



export default new TokenService();