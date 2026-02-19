import User from "../models/User";
import { Signup } from "../types/user_types";
import ErrorResponse from "../utils/ErrorResponse";


export const signupService = async ({ validateData }: Signup) => {
    const { name, email, password } = validateData;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new ErrorResponse("Email already in use", 409);
    }

    const user = await User.create({ name, email, password });
    return user
};
