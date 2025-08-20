const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	avatar: {
		url: String,
		publicId: String,
	},
	email: {
		type: String,
		required: true,
		unique: true,
		trim: true,
		lowercase: true,
	},
	password: {
		type: String,
		required: true,
		minLength: [6, "Password must be at least 6 characters long"],
		select: false,
	},
	refreshToken: [
		{
			type: String,
		},
	],
	role: {
		type: String,
		enum: ["customer", "admin"],
		default: "customer",
	},
})

const User = mongoose.model("User", userSchema)
module.exports = User
