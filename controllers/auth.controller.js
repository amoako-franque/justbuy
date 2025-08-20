const User = require("../model/user.model")
const bcrypt = require("bcryptjs")
const { generateTokens, setCookies } = require("../utils/generateTokens")

exports.signup = async (req, res) => {
	console.log("Signup request received", req.file, req.body)
	// const { name, email, password } = req.body

	// try {
	// 	const existingUser = await User.findOne({ email })
	// 	if (existingUser) {
	// 		return res.status(400).json({ message: "User already exists" })
	// 	}

	// 	const salt = await bcrypt.genSalt(10)
	// 	const hashPassword = await bcrypt.hash(password, salt)
	// 	const user = await User.create({ name, email, password: hashPassword })

	// 	// generate tokens

	// 	res.status(201).json({
	// 		message: "User created successfully",
	// 		user: {
	// 			id: user._id,
	// 			name: user.name,
	// 			email: user.email,
	// 			role: user.role,
	// 		},
	// 	})
	// } catch (error) {
	// 	console.error("Error during signup:", error)
	// 	return res.status(500).json({ message: "Internal server error" })
	// }
}

exports.login = async (req, res) => {
	const { email, password } = req.body

	if (!email || !password) {
		return res.status(400).json({ message: "All fields are required" })
	}

	try {
		const user = await User.findOne({ email }).select("+password")
		if (!user) {
			return res.status(400).json({ message: "Invalid credentials" })
		}

		const isMatch = await bcrypt.compare(password, user.password)
		if (!isMatch) {
			return res.status(400).json({ message: "Invalid credentials" })
		}

		// generate token
		const { accessToken, refreshToken } = generateTokens(user._id)

		// TODO:
		// check the length of the refresh token array
		// if it exceeds 3, remove the oldest one,
		// push teh new refresh token into the array

		// store in cookies
		setCookies(res, accessToken, refreshToken)

		res.status(200).json({
			message: "Login successful",
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
			tokens: {
				accessToken,
				refreshToken,
			},
		})
	} catch (error) {
		console.error("Error during login:", error)
		return res.status(500).json({ message: "Internal server error" })
	}
}

exports.getProfile = async (req, res) => {
	const user = req.user
	try {
		res.status(200).json({
			message: "Profile fetched successfully",
			user,
		})
	} catch (error) {
		console.error("Error fetching profile:", error)
		return res.status(500).json({ message: "Internal server error" })
	}
}
