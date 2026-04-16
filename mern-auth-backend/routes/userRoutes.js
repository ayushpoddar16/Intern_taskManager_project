const express = require("express");
const router = express.Router();
const { getAllUsers, getUserById, updateUser, deleteUser } = require("../controllers/userController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/",      protect, adminOnly, getAllUsers);   // admin only
router.get("/:id",   protect, getUserById);
router.put("/:id",   protect, updateUser);
router.delete("/:id",protect, deleteUser);   // admin only

module.exports = router;