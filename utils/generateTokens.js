const jwt = require("jsonwebtoken")

const generateTokens = (userId) => {
	const accessToken = jwt.sign({ userId }, process.env.JWT_ACCESS_SECRET, {
		expiresIn: process.env.JWT_ACCESS_EXPIRATION_MINUTES,
	})
	const refreshToken = jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET, {
		expiresIn: process.env.JWT_REFRESH_EXPIRATION_DAYS,
	})

	return { accessToken, refreshToken }
}

const setCookies = (res, accessToken, refreshToken) => {
	res.cookie("accessToken", accessToken, {
		httpOnly: true,
		sameSite: "strict",
		secure: process.env.NODE_ENV === "production", // Use secure cookies in production
		maxAge: 15 * 60 * 1000,
	})

	res.cookie("refreshToken", refreshToken, {
		httpOnly: true,
		sameSite: "strict",
		maxAge: 24 * 60 * 60 * 1000,
	})
}

module.exports = { generateTokens, setCookies }
