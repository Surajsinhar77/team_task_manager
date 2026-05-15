import { validationResult } from 'express-validator';
import ApiError from '../utils/apiError.js';
import AsyncHandler from '../utils/asyncHandler.js';

const validate = (schema) => {
  return AsyncHandler( async (req, res, next) =>{
    try {
      const queryObject = req.query && typeof req.query === 'object' 
        ? Object.fromEntries(Object.entries(req.query))
        : {};
      
      const parsed = await schema.parseAsync({
        body: req.body,
        query: queryObject,
        params: req.params,
      });

      if (parsed.body) {
        req.body = parsed.body;
      }
      if (parsed.query) {
        (req).validatedQuery = parsed.query;
      }
      if (parsed.params) {
        req.params = parsed.params ;
      }

      next();
    } catch (error) {
      if (error) {
        const errorMessages = error.issues?.map(err => err.message).join(', ') || 'Validation failed';
        throw new ApiError(400, errorMessages);
        return;
      }

      const errorMessage = error instanceof Error ? error.message : 'Validation failed';
      throw new ApiError(500, errorMessage);
    }
  });
};

export default validate;
