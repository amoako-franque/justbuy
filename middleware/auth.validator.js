const { body, validationResult } = require("express-validator")

const handleValidationErrors = (req, res, next) => {
	const errors = validationResult(req)
	if (!errors.isEmpty()) {
		const formattedErrors = errors.array().map((err) => ({
			field: err.path || err.param,
			message: err.msg,
			value: err.value || null,
		}))
		return res.status(400).json({ errors: formattedErrors })
	}
	next()
}

const validateSignup = [
	body("name")
		.trim()
		.notEmpty()
		.isLength({ min: 3 })
		.withMessage("Name is required and at least 3 characters long"),
	body("email")
		.trim()
		.isEmail()
		.withMessage("Invalid email format")
		.normalizeEmail(),
	body("password")
		.trim()
		.notEmpty()
		.isLength({ min: 6 })
		.withMessage(
			"Password is required and  must be at least 6 characters long"
		),
	handleValidationErrors,
]

module.exports = {
	validateSignup,
}
