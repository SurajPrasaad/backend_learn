const HTTP_STATUS = {

    OK: {
        code: 200,
        success: true
    },
    CREATED: {
        code: 201,
        success: true
    },
    NO_CONTENT: {
        code: 204,
        success: true
    },

    BAD_REQUEST: {
        code: 400,
        success: false
    },
    UNAUTHORIZED: {
        code: 401,
        success: false
    },
    FORBIDDEN: {
        code: 403,
        success: false
    },
    NOT_FOUND: {
        code: 404,
        success: false
    },
    CONFLICT: {
        code: 409,
        success: false
    },
    UNPROCESSABLE: {
        code: 422,
        success: false
    },
    TOO_MANY_REQUESTS: {
        code: 429,
        success: false
    },

    INTERNAL_ERROR: {
        code: 500,
        success: false
    },
    SERVICE_UNAVAILABLE: {
        code: 503,
        success: false
    }
}

export default HTTP_STATUS;