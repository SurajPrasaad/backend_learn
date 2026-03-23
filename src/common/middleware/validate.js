import ApiError from "../utils/ApiError.js";

const validate = (DtoClass) => {
    return (request, response, next) => {
        const dto = DtoClass.from(request.body);

        if (!dto.isValid()) {
            return next(ApiError.unprocessable("Validation failed", dto.getErrors()));
        }

        request.body = dto.toJSON();
        next();
    };
};

export default validate;