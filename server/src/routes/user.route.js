import express from "express";
import {
   registerUser,
   getUserByUniqueId,
} from "../controllers/user.controller.js";
const router = express.Router();

router.post("/signup", registerUser);
router.get("/user/:uniqueId", getUserByUniqueId);

export default router;
