import express from "express";
import { signup, getAllUsers, login } from "file:///C:/Users/Asfand/Desktop/database/controllers/userController.js";



const router = express.Router();

router.post("/signup", signup);
router.get("/users", getAllUsers);
router.post("/login", login);
 
export default router;
