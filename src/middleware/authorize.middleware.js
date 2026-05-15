import ApiError from "../utils/apiError.js"


export const ProjectAuthorize = (roles) => {
    return (req, res, next) => {
        if (!req.project) {
            return next(new ApiError(403, "Project information is missing for authorization"));
        }

        if (!roles.includes(req.project.role)) {
            return next(new ApiError(403, "You do not have the required role to access this project"));
        }

        next();
    }
}