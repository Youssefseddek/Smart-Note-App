import joi from 'joi'

// register validation
export const register = {
    body: joi.object().required().keys({
        name: joi.string().pattern(new RegExp(/[a-zA-Z\u0621-\u064Aء-ئ][^#&<>\"~;$^%{}?]{2,20}$/)).min(2).max(20).required().messages({
            'any.required': 'Plz enter your username',
            'string.base': 'Only char is acceptable',
        }),

        email: joi.string().email().required()
        ,
        password: joi.string().pattern(new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)).required()
        ,
        cPassword: joi.string().valid(joi.ref('password')).required()
    })
}


// login validation
export const login = {
    body: joi.object().required().keys({
        email: joi.string().email().required(),
        password: joi.string().pattern(new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)).required()
    })
}

// forget password validation
export const forgetPassword = {
    body: joi.object().required().keys({
        email: joi.string().email().required()
    })
}


// reset password validation
export const resetPassword = {
    body: joi.object().required().keys({
        email: joi.string().email().required(),
        otp: joi.string().length(6).required(),
        newPassword: joi.string().pattern(new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)).required(),
        cNewPassword: joi.string().valid(joi.ref('newPassword')).required()
    })
}

