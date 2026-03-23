// utils/ApiError.js
import HTTP_STATUS  from "../config/httpStatus.js";

class ApiError extends Error {

    constructor(status, message, errors = null) {
        super(message); // Error.message set hota hai

        const { code, success } = status;

        this.statusCode = code;
        this.success = success;
        this.errors = errors;

        // Stack trace properly capture ho
        Error.captureStackTrace(this, this.constructor);
    }


    // 4xx Client Errors
    static badRequest(message = "Bad Request", errors = null) {
        return new ApiError(HTTP_STATUS.BAD_REQUEST, message, errors);
    }

    static unauthorized(message = "Unauthorized") {
        return new ApiError(HTTP_STATUS.UNAUTHORIZED, message);
    }

    static forbidden(message = "Forbidden") {
        return new ApiError(HTTP_STATUS.FORBIDDEN, message);
    }

    static notFound(message = "Resource not found") {
        return new ApiError(HTTP_STATUS.NOT_FOUND, message);
    }

    static conflict(message = "Conflict") {
        return new ApiError(HTTP_STATUS.CONFLICT, message);
    }

    static unprocessable(message = "Unprocessable Entity", errors = null) {
        return new ApiError(HTTP_STATUS.UNPROCESSABLE, message, errors);
    }

    static tooManyRequests(message = "Too many requests") {
        return new ApiError(HTTP_STATUS.TOO_MANY_REQUESTS, message);
    }


    // 5xx Server Errors
    static internal(message = "Internal Server Error") {
        return new ApiError(HTTP_STATUS.INTERNAL_ERROR, message);
    }

    static serviceUnavailable(message = "Service Unavailable") {
        return new ApiError(HTTP_STATUS.SERVICE_UNAVAILABLE, message);
    }
}

export default ApiError;