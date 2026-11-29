const Joi = require("joi");

module.exports.validateUserSignUp = Joi.object({
    email: Joi.string().required().email(),
    username: Joi.string().required(),
    password: Joi.string().required().min(6),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required().messages({
        'any.only': 'Password do not match',
    }).required()
});

module.exports.validateUserSignIn = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required(),
});