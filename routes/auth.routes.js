const express = require("express")
const {
	signup,
	login,
	getProfile,
} = require("../controllers/auth.controller.js")
const { verifyToken } = require("../middleware/auth.middleware.js")
const { validateSignup } = require("../middleware/auth.validator.js")
const upload = require("../middleware/upload.js")
const router = express.Router()

router.post("/signup", upload.single("image"), signup)
router.post("/login", login)
router.get("/profile", verifyToken, getProfile)

module.exports = router
