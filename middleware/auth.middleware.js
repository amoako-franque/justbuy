const jwt = require("jsonwebtoken")
const User = require("../model/user.model")

exports.verifyToken = async (req, res, next) => {
	const accessToken = req.cookies.accessToken

	if (!accessToken) {
		return res.status(401).json({ message: "Access token is missing" })
	}

	try {
		const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET)
		console.log(decoded)

		const user = await User.findById(decoded.userId)
		console.log(user)

		req.user = user
		next()
	} catch (error) {
		console.error("Token verification failed:", error)
		return res.status(403).json({ message: "Invalid or expired access token" })
	}
}
