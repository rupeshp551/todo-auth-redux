import mongoose from "mongoose";

const multerSchema = new mongoose.Schema({
    picture: {
        type: String,
        required: true
    }
}, { timestamps: true });

const Picture = mongoose.model("picture", multerSchema);
export default Picture;