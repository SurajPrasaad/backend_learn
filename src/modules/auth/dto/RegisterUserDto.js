import Joi from "joi";
import BaseDto from "../../../common/dto/base.dto.js";

class RegisterUserDto extends BaseDto {

    schema() {
        return Joi.object({
            name: Joi.string()
                .trim()
                .min(2)
                .max(50)
                .required()
                .messages({
                    "string.min":  "Name must be at least 2 characters",
                    "string.max":  "Name must be at most 50 characters",
                    "any.required": "Name is required",
                }),

            email: Joi.string()
                .trim()
                .lowercase()
                .email()
                .required()
                .messages({
                    "string.email": "Invalid email format",
                    "any.required": "Email is required",
                }),

            password: Joi.string()
                .min(8)
                .max(32)
                .pattern(/[A-Z]/, "uppercase")
                .pattern(/[0-9]/, "number")
                .required()
                .messages({
                    "string.min":         "Password must be at least 8 characters",
                    "string.pattern.name": "Password must have {#name}",
                    "any.required":        "Password is required",
                }),

            role: Joi.string()
                .valid("user", "admin")
                .default("user"),
        });
    }
}

export default RegisterUserDto;