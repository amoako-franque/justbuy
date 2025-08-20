const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	description: {
		type: String,
		required: true,
		trim: true,
	},
	price: {
		type: Number,
		required: true,
		min: 0,
	},
	// images: [
	// 	{
	// 		url: String,
	// 		publicId: String,
	// 	},
	// ],
	image: {
		url: String,
		publicId: String,
	},
	category: {
		type: String,
		enum: ["electronics", "clothing", "books", "home", "beauty"],
		required: true,
	},
	isFeatured: {
		type: Boolean,
		default: false,
	},
})

const Product = mongoose.model("Product", productSchema)
module.exports = Product
