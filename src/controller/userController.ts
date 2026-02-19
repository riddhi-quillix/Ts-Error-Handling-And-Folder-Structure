import { Request, Response, NextFunction } from "express";
import { signupService } from "../services/userService";
import giveResponse from "../utils/giveResponse";
import { signupSchema } from "../validation/user_validation";

export async function createUser(req: Request, res: Response, next: NextFunction) {
    try {
        const reqData = req.body
        const validateData = await signupSchema.validateAsync(reqData)

        const user = await signupService({validateData});
        giveResponse(res, 201, true, "User registered successfully", { user });
    } catch (err) {
        next(err); // sent to errorHandler
    }
}

// export async function createUser(req, res) {
//     try {
//         const validateData = await signupSchema.validateAsync(req.body);
//         const { name, email, password } = validateData;

//         const hashPass = await bcrypt.hash(password, 8);
//         const user = await User.create({ name, email, password: hashPass });

//         return res.status(200).json({ message: "signup successfully", data: user });
//     } catch (error) {
//         // return res
//         //     .status(500)
//         //     .json(new apiResponse(500, "Internal Server Error!", {}, error));
//     }
// }

// async function login(req, res) {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) {
//         return res
//             .status(404)
//             .json({ message: "user not found with this email" });
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//         return res.status(400).json({ message: "Invalid credentials" });
//     }
//     const token = jwt.sign(
//         {
//             _id: user._id,
//             email: user?.email,
//             name: user?.name,
//             // exp: 36000,
//             generatedOn: new Date().getTime(),
//         },
//         "abcd1234"
//     );
//     delete user.password;
//     return res
//         .status(200)
//         .json({ message: "login successfully", data: { user, token } });
// }

// async function getUser(req, res) {
//     const userId = req.uId;
//     const user = await User.findById(userId);
//     if (!user) {
//         return res.status(404).json({ message: "user not found." });
//     }
//     return res
//         .status(200)
//         .json({ message: "user get successfully", data: user });
// }

// async function createProduct(req, res) {
//     const page = 1;
//     const limit = 10;
//     const skip = (page - 1) * limit;

//     // const userId = "67b81ef4e2ccc29551362920";
//     // const product = await Product.create({
//     //     userId,
//     //     products: req.body.products,
//     // });

//     // const product = await Product.updateMany(
//     //     { "products.price": 50 },
//     //     { $set: { "products.$.price": 45 } }  // $ positional operator only updates the first matching element within each document
//     // );

//     // const product = await Product.updateMany(
//     //     { "products.price": 50 },
//     //     { $set: { "products.$[elem].price": 45 } },
//     //     { arrayFilters: [{ "elem.price": 50 }] } // This ensures all elements with price 50 are updated
//     // );

//     // const product = await Product.find({ "products.price": 45 });

//     // const product = await Product.aggregate([
//     //     {
//     //         $match: { "products.price": 45 },
//     //     },
//     // ]);

//     // const product = await Product.find(
//     //     { "products.price": 45 },
//     //     { products: { $elemMatch: { price: 45 } } } // Only return matching objects
//     // );

//     // const product = await Product.find({
//     //     title: { $regex: req.body.search, $options: "i" },
//     // })
//     //     .skip(skip)
//     //     .limit(limit);

//     const product = await Product.aggregate([
//         {
//             $match: {
//                 "products.price": 45,
//                 title: { $regex: req.body.search, $options: "i" },
//             },
//         },
//         {
//             $lookup: {
//                 from: "users",
//                 localField: "userId",
//                 foreignField: "_id",
//                 pipeline: [
//                     {
//                         $project: {
//                             name: 1,
//                             _id: 0,
//                         },
//                     },
//                 ],
//                 as: "user",
//             },
//         },
//         // {
//         //     $unwind: {
//         //         path: "$user",
//         //         preserveNullAndEmptyArrays: true,
//         //     },
//         // },
//         { $skip: skip },
//         { $limit: limit },
//         {
//             $project: {
//                 _id: 1,
//                 userId: 1,
//                 title: 1,
//                 // username: "$user.name",
//                 username: { $arrayElemAt: ["$user.name", 0] },
//                 userData: "$user",
//                 products: {
//                     $filter: {
//                         input: "$products",
//                         as: "product",
//                         cond: { $eq: ["$$product.price", 45] },
//                     },
//                 },
//             },
//         },
//     ]);

//     // const product = await Product.aggregate([
//     //     {
//     //         $match: { "products.price": 45 }, // Find documents where at least one product has price 45
//     //     },
//     //     {
//     //         $set: {
//     //             products: {
//     //                 $map: {
//     //                     input: "$products",
//     //                     as: "product",
//     //                     in: {
//     //                         $cond: {
//     //                             if: { $eq: ["$$product.price", 45] },
//     //                             then: {
//     //                                 $mergeObjects: ["$$product", { price: 50 }], // update price : 50
//     //                             },
//     //                             else: "$$product",
//     //                         },
//     //                     },
//     //                 },
//     //             },
//     //         },
//     //     },
//     //     {
//     //         $merge: {
//     //             into: "products", // Replace "products" with your actual collection name
//     //             whenMatched: "merge", // Merge updates into existing documents
//     //             whenNotMatched: "discard", // Ignore documents that don’t match
//     //         },
//     //     },
//     // ]);

//     return res
//         .status(200)
//         .json({ message: "product create successfully", data: product });
// }

// export { createUser };

// let str = "";
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n - i; j++) {
//     str += " ";
//   }
//   for (let k = 1; k <= i; k++) {
//     str += " *";
//   }

//   str += "\n";
// }
// for (let i = n - 1; i >= 1; i--) {
//   for (let j = 1; j <= n - i; j++) {
//     str += " ";
//   }
//   for (let k = 1; k <= i; k++) {
//     str += " *";
//   }

//   str += "\n";
// }

// console.log(str);
