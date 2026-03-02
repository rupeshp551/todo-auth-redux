import Picture from "../models/multerSchema.js";

const addPicture = async(req, res) => {
    try {
        if(!req.file) {
            return res.status(400).json({
                success: false,
                message: "File not uploaded"
            });
        }

        const allowedTypes = ["image/jpeg","image/png", "image/svg"];

        if(!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: "Invalid image format"
            });
        }

        const imageURL = `http://localhost:8001/upload/${req.file.filename}`

        const pic = await Picture.create({
            picture: imageURL
        });

        return res.status(200).json({
            success: true,
            message: "Image uploaded successfully",
            data: pic
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export default addPicture;