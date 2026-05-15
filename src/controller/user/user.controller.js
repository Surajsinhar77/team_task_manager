import AuthService from '../../services/auth/auth.service.js';
import AsyncHandler from '../../utils/asyncHandler.js'
import ApiResponse from '../../utils/apiResponse.js'

export const userInfo = AsyncHandler(async (req, res) => {
    const user = await AuthService.getUserById(req.user._id);
    res.status(200).json(new ApiResponse(200, { user }, 'User profile retrieved successfully'));
});


export const GetUserByEmail = AsyncHandler(async (req, res) => {
    const { email } = req.query;
    const user = await AuthService.getUserByEmail(email);
    res.status(200).json(new ApiResponse(200, { user }, 'User retrieved successfully'));
});

export const GetUserById = AsyncHandler(async (req, res) => {
    const { id } = req.params;
    const user = await AuthService.getUserById(id);
    res.status(200).json(new ApiResponse(200, { user }, 'User retrieved successfully'));
});