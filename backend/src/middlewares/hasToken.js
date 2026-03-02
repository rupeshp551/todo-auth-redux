import jwt from "jsonwebtoken";
import User from "../models/userSchema.js"
import "dotenv/config";

const hasToken = async(req, res, next) => {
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

                if(!user){
                    return res.status(401).json({
                        success: false,
                        message: "User not found"
                    })
                }

                req.userId = id;
                next();
        
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

export default hasToken;