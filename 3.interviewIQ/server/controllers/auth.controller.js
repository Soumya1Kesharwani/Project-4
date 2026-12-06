import genToken from "../config/token.js";
import User from "../models/user.model.js";

const isProd = process.env.NODE_ENV === "production";
const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
};

export const googleAuth = async (req, res) => {
    try {
        const { name, email } = req.body;
        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({
                name,
                email
            })
        }
        let token = await genToken(user._id);
        res.cookie("token", token, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({ message: `Google auth error ${error}` })
    }
};

export const logout = async (req, res) => {
    try {
        res.clearCookie("token", cookieOptions)
        return res.status(200).json({ message: "LOGOUT Successfully" })
    } catch (error) {
        return res.status(500).json({ message: `Logout Error error ${error}` })
    }
};