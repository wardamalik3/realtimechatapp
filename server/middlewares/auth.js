import Userchat from "../models/Userchat.js";
import jwt from "jsonwebtoken";

// Middleware to protect routes to ensure baciscally only authenticated(which have token an dalso have the right token whcih is checked by decoded thing ) users willl be able to use certain routes
export const protectRoute = async (req, res, next) => {
  try {
     const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer "))
    {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded JWT:', decoded);
    const user = await Userchat.findById(decoded.userid).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    req.user = user; // Attach user to request
    next(); // Move to the next middleware or route
  } catch (error) {
    return res.status(401).json({ success: false, message: "Unauthorized", error: error.message });
  }
};


{/***explanationnnnn:
   protectRoute is doing:

Validates token

Finds user

Attaches user to req.user  
  */}