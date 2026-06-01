
const dataMethod = ['body', 'params', 'query', 'headers']


export const validation = (Schema) => {
    return (req, res, next) => {
        try {
            // Array to collect all validation errors
            const validationArr = []

            // Iterate through all data sources (body, params, query, headers)
            dataMethod.forEach(key => {
                if (Schema[key]) {
                    // Validate each data source against its schema
                    const validationResult = Schema[key].validate(req[key], { abortEarly: false })

                    // Collect validation errors if any
                    if (validationResult?.error) {
                        validationArr.push(validationResult.error.details)
                    }
                }
            })

            // Return validation errors if found
            if (validationArr.length) {
                res.status(400).json({ message: "Validation error", validationArr })
            } else {
                // Proceed to next middleware if all validations pass
                return next()
            }
        } catch (error) {
            // Handle unexpected errors
            res.status(500).json({ message: "Catch error", errmsg: error.message, stack: error.stack })
        }
    }
}