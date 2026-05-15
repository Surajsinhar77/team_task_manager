import User from "../../model/auth/user.model.js";
import Token from "../../model/auth/token.model.js";
import TokenService from "./token.service.js"
import ApiError from "../../utils/apiError.js"
import bcrypt from 'bcryptjs';

class AuthService {
    
    checkUserExists = async(email)=> {
        const existingUser = await User.findOne({ email });
        return !!existingUser;
    }

    async HashPassword(password) {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, salt);
    }

    async validateCredentials(user, password){
        if (!user) {
        throw new ApiError(404, 'User not exist please register');
        }

        if (!user.password) {
        throw new ApiError(400, 'Invalid credentials.');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
        throw new ApiError(400, 'Invalid credentials.');
        }

        return user;
    }
  

    async register(name, email, password){
        if (await this.checkUserExists(email)) {
            throw new ApiError(409, 'User already exists');
        }
        const hashedPassword = await this.HashPassword(password);
        const user = new User({ name, email, password: hashedPassword });
        await user.save();
        user.password = undefined;
        return user;
    }


    async login(email, password) {
        const user = await User.findOne({ email }).select('+password');

        if(!user) {
            throw new ApiError(404, 'User not exist please register');
        }

        const validatedUser = await this.validateCredentials(user, password);
        if (!validatedUser) {
            throw new ApiError(400, 'Invalid credentials.');
        }

        const { accessToken, refreshToken } = await TokenService.generateAuthTokens(validatedUser);
        await Token.create({ user: validatedUser._id, token: refreshToken.token });

        validatedUser.password = undefined; 

        return {
            token:{
                accessToken,
                refreshToken
            },
            user: validatedUser
        };
    }


    refreshToken = async (oldRefreshToken) => {
        const existingToken = await Token.findOne({ refreshToken: oldRefreshToken });
        if (!existingToken) {
            throw new ApiError(401, 'Invalid refresh token');
        }

        const decoded = TokenService.verifyToken(oldRefreshToken);
        if (!decoded) {
            throw new ApiError(401, 'Invalid refresh token');
        }

        const user = await User.findById(decoded.sub);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }

        const { accessToken, refreshToken } = await TokenService.generateAuthTokens(user);
        existingToken.refreshToken = refreshToken;
        await existingToken.save();

        return { accessToken, refreshToken };
    }

    async getUserById(userId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        user.password = undefined;
        return user;
    }


    async logout(refreshToken) {
        const token = await Token.findOne({ refreshToken });
        if (!token) {
            throw new ApiError(404, 'Refresh token not found');
        }
        await token.deleteOne();
    }  

    async getUserByEmail(email) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        user.password = undefined;
        return user;
    }

}

export default new AuthService();