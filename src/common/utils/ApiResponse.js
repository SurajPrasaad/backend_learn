import HTTP_STATUS from "../config/httpStatus.js";

class ApiResponse {
    // static ok(response, message, data = null) {
    //     return response.status(200).json({
    //         success: true,
    //         message,
    //         data
    //     })
    // }

    // static created(response,message,data=null){
    //     return response.status(201).json({
    //         success:true,
    //         message,
    //         data
    //     })
    // }

    // static noContent(response){
    //     return response.status(204).send()
    // }

    static _send(response, status, message, payload = {}) {
        const { code, success } = status;

        if (code === 204) return response.status(204).send();

        return response.status(code).json({
            success,
            message,
            ...payload
        })
    }



    static ok(response, message, data = null) {
        return this._send(response, HTTP_STATUS.OK, message, data);
    }

    static created(response, message, data = null) {
        return this._send(response, HTTP_STATUS.CREATED, message, data);
    }

    static noContent(response) {
        return this._send(response, HTTP_STATUS.NO_CONTENT)
    }

    static badRequest(response, message = "Bad Request", errors = null) {
        return this._send(response, HTTP_STATUS.BAD_REQUEST, message, { errors });
    }

    static unauthorized(response, message = "Unauthorized") {
        return this._send(response, HTTP_STATUS.UNAUTHORIZED, message);
    }

    static forbidden(response, message = "Forbidden") {
        return this._send(response, HTTP_STATUS.FORBIDDEN, message)
    }

    static notFound(response, message = "Resources Not Found") {
        return this._send(response, HTTP_STATUS.NOT_FOUND, message)
    }

    static conflict(response, message = "Conflict") {
        return this._send(response, HTTP_STATUS.CONFLICT, message);
    }

    static unprocessable(response, message = "Unprocessable Entity", errors = null) {
        return this._send(response, HTTP_STATUS.UNPROCESSABLE, message, { errors });
    }

    static tooManyRequests(response, message = "Too many requests") {
        return this._send(response, HTTP_STATUS.TOO_MANY_REQUESTS, message);
    }

    static internalError(response, message = "Internal Server Error") {
        return this._send(response, HTTP_STATUS.INTERNAL_ERROR, message);
    }

    static serviceUnavailable(response, message = "Service Unavailable") {
        return this._send(response, HTTP_STATUS.SERVICE_UNAVAILABLE, message);
    }

}



export default ApiResponse;