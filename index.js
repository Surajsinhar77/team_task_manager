import "dotenv/config";
import express from "express";
import connectDB from "./src/config/db.js";
import morganMiddleware from "./src/config/morgan.js";
import ApiError from "./src/utils/apiError.js";
import cors from "cors";
import router from "./src/routes/routes.js";

connectDB();

const app = express();

// ----- To parse JSON bodies --------
app.use(express.json());

const allowedOrigins= [
  process.env.FRONTEND_LIVE_URL,
  "http://localhost:5173",
  "http://localhost:3001" // Local development
].filter((Boolean));

// To enable Cross-Origin Resource Sharing
const corsOptions = {
  origin: (
    origin,
    callback,
  ) => {
   
    if (!origin) {
      callback(null, true);
      return;
    }

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    console.warn(
      `CORS: Origin "${origin}" is not allowed. Allowed origins:`,
      allowedOrigins,
    );
    callback(new Error(`Not allowed by CORS. Origin: ${origin}`));
  },
  credentials: true,
};

app.use(cors(corsOptions));

// Use 'combined' for timestamped logs
// HTTP request logger (only in development)
if (process.env.NODE_ENV === 'development') {
  app.use(morganMiddleware);
}

// --- Public Health Check Endpoint (for ALB) ---
app.get("/public/health", (_req, res)=> {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "TTM Backend",
  });
});

app.use("/api/v1", router);

// 404 handler
app.use((req, res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found.`));
});


// --- Global Error Handler ---
app.use((err, req, res, next) => {
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    err = new ApiError(401, 'Invalid token.');
  }
  if (err.name === 'TokenExpiredError') {
    err = new ApiError(401, 'Token has expired. Please log in again.');
  }

  // Handle Mongoose cast errors (invalid ObjectId)
  if (err.name === 'CastError') {
    err = new ApiError(400, `Invalid ${err.path}: ${err.value}.`);
  }

  // Handle Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    err = new ApiError(409, `${field} already exists.`);
  }

  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    err = new ApiError(422, 'Validation failed.', errors);
  }

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal server error.';

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(err.errors?.length > 0 && { errors: err.errors }),
    ...(process.env.NODE_ENV === 'development' && !err.isOperational && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});