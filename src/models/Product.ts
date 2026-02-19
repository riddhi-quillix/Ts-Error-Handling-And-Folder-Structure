import mongoose from "mongoose";
import { title } from "process";

const productSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
    },
    title: {
        type: String,
    },
    products: [
        {
            price: {
                type: Number,
            },
            name: {
                type: String,
            },
        },
    ],
});

export default mongoose.model("Product", productSchema);
