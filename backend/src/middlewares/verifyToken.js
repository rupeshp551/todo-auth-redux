import jwt from "jsonwebtoken";
import User from "../models/userSchema.js"
import "dotenv/config";

const verifyToken = async(req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(400).json({
                success: false,
                message: "Invalid auth header"
            })
        }

        const token = authHeader.split(" ")[1];

        jwt.verify(token, process.env.SECRET_KEY, async(err, decoded) => {
            if(err){
                if(err.name === "TokenExpiredError"){
                    return res.status(401).json({
                        success: false,
                        message: "Token expired"
                    })
                }
                else return res.status(401).json({
                    success: false,
                    message: "Token invalid"
                })
            }
            else{
                
                const { id } = decoded;

                const user = await User.findById(id);

                // console.log(id);

                if(!user){
                    return res.status(401).json({
                        success: false,
                        message: "User not found"
                    })
                }

                user.isVerified = true;
                user.token = null;
                await user.save();

                return res.status(200).json({
                    success: true,
                    message: "User verified successfully"
                })
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

export default verifyToken;