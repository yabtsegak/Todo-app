const { registerUser, loginUser, verifyEmail, editProfile} = require("../controllers/user");
const express=require("express");
const upload=require("../middleware/uploadMiddleware")
const {protect}=require("../middleware/authMiddleware")
const router=express.Router();

console.log("editProfile:", typeof editProfile);
console.log("upload:", typeof upload);
console.log("protect:", typeof protect);
console.log("upload.single:", typeof upload.single);

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/verify-email", verifyEmail);
router.put(
  "/edit-profile",
  protect,
  upload.single("image"),
  editProfile
);
module.exports=router;