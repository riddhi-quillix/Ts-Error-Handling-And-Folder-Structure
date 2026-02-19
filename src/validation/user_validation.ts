import joi, { ObjectSchema } from "joi";

type Signup = {
    name: string;
    email: string;
    password: string;
};

const signupSchema: ObjectSchema<Signup> = joi.object({
    name: joi.string().required(),
    email: joi.string().trim().required(),
    password: joi.string().trim().required(),
});

export { signupSchema };
