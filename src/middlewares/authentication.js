import jwt from 'jsonwebtoken';
import { User } from '../../DB/models/user.model.js';
import { errorHandler } from './error-handling.middleware.js';
import RevokedToken from '../../DB/models/revokedToken.model.js';
import { ErrorClass } from '../../utils/error-class.utils.js';


const auth = () => {
    return errorHandler(
        async (req, res, next) => {
            // Extract authorization header
            const { authorization } = req.headers;

            // Validate Bearer token format
            if (!authorization || !authorization.startsWith(process.env.BearerKey)) {
                return next(new ErrorClass("In-valid Bearer key or missing token", 401));
            }

            // Extract token from header (removes "Bearer " prefix)
            const token = authorization.split(process.env.BearerKey)[1];

            // Check if token has been revoked (user logged out)
            const isRevoked = await RevokedToken.findOne({ token });
            if (isRevoked) {
                return next(new ErrorClass("Token has been revoked. Please log in again.", 401));
            }

            // Verify and decode JWT token using public key
            const decoded = jwt.verify(token, process.env.JWT_PUBLIC_KEY, { algorithms: ['RS256'] });

            // Validate token payload structure
            if (!decoded || !decoded.id || !decoded.isLoggedIn) {
                return next(new ErrorClass("In-valid token payload", 400));
            }

            // Fetch user from database
            const user = await User.findById(decoded.id).select('userName email');
            if (!user) {
                return next(new ErrorClass("User not found", 404));
            }

            // Attach user and token to request object for next middleware/controller
            req.user = user;
            req.token = token;

            return next();
        }
    );
};

export default auth;