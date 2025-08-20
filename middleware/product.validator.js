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

const validateAddProduct = [
	body("name")
		.trim()
		.notEmpty()
		.isLength({ min: 3 })
		.withMessage("Name is required "),
	body("description")
		.trim()
		.notEmpty()
		.isLength({ min: 10 })
		.withMessage(
			"Description is required and must be at least 10 characters long"
		),
	body("price")
		.isNumeric()
		.withMessage("Price must be a number")
		.custom((value) => {
			if (value <= 0) {
				throw new Error("Price must be greater than zero")
			}
			return true
		}),
	body("category")
		.trim()
		.notEmpty()
		.isIn(["electronics", "clothing", "books", "home", "beauty"])
		.withMessage(
			"Category is required and must be one of the predefined categories"
		),
	handleValidationErrors,
]

module.exports = {
	validateSignup,
}
