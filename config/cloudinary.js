const cloudinary = require("cloudinary").v2

cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
})

// Function to upload an image to Cloudinary
const uploadImage = async (file) => {
	// if (!file) {
	// 	throw new Error("No file provided for upload")
	// }
	// const buffer = file.buffer || Buffer.from(await file.arrayBuffer())
	try {
		const result = await cloudinary.uploader.upload(file, {
			folder: "user_avatars",
			allowed_formats: ["jpg", "png", "jpeg", "webp"],
		return result
	} catch (error) {
		console.error("Error uploading image to Cloudinary:", error)
		throw error
	}
}
module.exports = cloudinary
