import Joi from 'joi'

export const payloadValidationMiddleware = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,   // return all errors
      stripUnknown: true  // remove unknown fields
    });

    if (error) {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.details.map(d => d.message)
      });
    }

    req[property] = value; // sanitized input
    next();
  };
};

