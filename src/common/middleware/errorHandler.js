import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js";

const errorHandler = (response, request, next, error) => {
    if (error instanceof ApiError) {
        return response.status(error.statusCode).json({
            success: error.success,
            message: error.message,
            error: error.errors ?? null
        })
    }

    console.error("Unhandled Error:", error);
    return ApiResponse.internalError(response, "Something went wrong");
}

export default errorHandler;