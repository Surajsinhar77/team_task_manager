import TokenService from '../services/auth/token.service.js';
import User from '../model/auth/user.model.js';
import { ROLES } from '../config/constant.js';



export const protect = async (req, res, next) => {
  let token
  const authHeader = req.headers.authorization;
  token = req.query.authToken

  if ((authHeader && authHeader.startsWith('Bearer ')) || token) {

    try {
      // 1. Extract the token from the header
      token = token || authHeader?.split(' ')[1];

      if (!token) {
        res.status(401).json({ message: 'Not authorized, no token.' });
        return;
      }

      const accessSecret = process.env.JWT_ACCESS_SECRET;
      if (!accessSecret) {
        res.status(500).json({ message: 'Server configuration error.' });
        return;
      }

      // 2. Use the TokenService to verify the access token
      const decoded = TokenService.verifyToken(token, accessSecret);
      // 3. Find the user from the token's payload and attach to the request

      const user = await User.findById({ _id: decoded.id })
        .select('-password');

      if (!user) {
        res.status(401).json({ message: 'User not found.' });
        return;
      }
      req.user = user;

      next(); // Proceed to the protected route
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed.' });
    }
    return;
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token.' });
  }
};