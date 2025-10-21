const errorMiddleware =( err, req, res, next) => {
    try {
        let error = {...err };
        error = err.message;
        console.error(err)

        // mongoose  bad objectId
        if (err.name === 'CastError') {
            const message = 'Resource not found';
            error = new Error(message);
            error.statusCode = 404;
        }
        // mongoose duplicate key
        if(err.code === 11000) {
            const message = 'Duplicate field value entered';
            error = new Error(message);
            error.statusCode = 404
        }

        // mongoose validation error
        if(err.name === 'ValidationError') {
            const message = Object.values(err.errors).map(val => val.message).join(', ');
            error = new Error(message);
            error.statusCode = 400;
        }

        // Handle specific error messages for user feedback
        if (err.statusCode === 401) {
            // Send the error message to the user instead of logging it
            return res.status(err.statusCode).json({
                success: false,
                error: error.message || 'Unauthorized'
            });
        }

        // Log the specific validation error message
        if (err.name === 'ValidationError' && err.errors.email) {
            console.error(`Validation Error: ${err.errors.email.message}`);
        }

        res.status(error.statusCode || 500).json({
            success: false,
            error: error.message || 'Server Error'
        });
    } catch (error) {
        next(error);
    }
}

export default errorMiddleware;