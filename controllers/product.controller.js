// add product, view products, update product, delete product, view product details,
// view isfeatued, view by category, toggle isfeatured

const Product = require("../model/product.model")

exports.addProduct = async (req, res) => {
	const { name, description, price, category } = req.body

	// upload img to cloudinary

	try {
		const product = await Product.create({
			name,
			description,
			price,
			category,
		})

		res.status(201).json({
			message: "Product added successfully",
			product,
		})
	} catch (error) {
		console.error("Error adding product:", error)
		return res.status(500).json({ message: "Internal server error" })
	}
}
