import Userchat from '../models/Userchat.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../lib/utils.js';
import  cloudinary  from '../lib/cloudinary.js';

// Signup a new user
export const signup = async (req, res) => {
  const { fullName, email, password, bio } = req.body;

  try {
    if (!fullName || !email || !password || !bio) {
      return res.status(400).json({ success: false, message: "Missing Details" });
    }

    const user = await Userchat.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, message: "Account already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await Userchat.create({
      fullName,
      email,
      password: hashedPassword,
      bio,
    });

    const token=generateToken(newUser._id)
    res.status(201).json({ success: true, message: "User created successfully", user: newUser,token });
   

  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};


//login a new user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userData = await Userchat.findOne({ email });

    if (!userData) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, userData.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(userData._id);

    res.json({ success: true, userData, token, message: "Login successful" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};


//controller to check if the user is authenticated:
export const checkAuth=(req,res)=>{
  res.json({success:true,user:req.user});
}

//controller to update user probfile updates:
export const updateProfile = async (req, res) => {
  try {
    const { profilePic, bio, fullName } = req.body;
    const userId = req.user._id;
    let updatedUser;

    if (!profilePic) {
      // Update without changing profile picture
      updatedUser = await Userchat.findByIdAndUpdate(
        userId,
        { bio, fullName },
        { new: true }
      );
    } else {
      // Upload new profile picture to Cloudinary
      const upload = await cloudinary.uploader.upload(profilePic);

      // Update with new profile picture URL
      updatedUser = await Userchat.findByIdAndUpdate(
        userId,
        {
          profilePic: upload.secure_url,
          bio,
          fullName,
        },
        { new: true }
      );
    }

    res.status(200).json({ success: true, user: updatedUser });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};