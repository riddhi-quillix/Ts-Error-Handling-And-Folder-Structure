import mongoose from "mongoose";

const connectToDb = () => {
  mongoose
    .connect(
      "mongodb://localhost:27017/TsDemo"
      // "mongodb+srv://riddhi_domadiya:xrEbj3xPE059NKBP@riddhi.hlb9k1d.mongodb.net/TsDemo"
    )
    .then(() => {
      console.log("connect database");
    })
    .catch((e) => {
      console.log(e, "error");
    });
};

export { connectToDb };

