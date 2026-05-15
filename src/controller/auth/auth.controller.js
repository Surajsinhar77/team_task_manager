import AuthService from '../../services/auth/auth.service.js';
import AsyncHandler from '../../utils/asyncHandler.js'
import ApiResponse from '../../utils/apiResponse.js'

export const register = AsyncHandler(async (req, res) => {
    const {name, email, password } = req.body;
    await AuthService.register(name, email, password);
    res.status(201).json(new ApiResponse(201, { message: 'User registered successfully' }));
});

export const login = AsyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const data = await AuthService.login(email, password);
    res.status(200).json(new ApiResponse(200, data, 'User logged in successfully'));
});


export const refreshToken = AsyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    const newTokens = await AuthService.refreshToken(refreshToken);
    res.status(200).json(new ApiResponse(200, newTokens, 'Token refreshed successfully'));
});
