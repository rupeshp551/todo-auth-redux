import yup from "yup";

export const userValidationSchema = yup.object({
    username: yup.string().trim().required("Username cannot be empty")
    .min(3, "Username must be atleast 3 characters")
    .max(20, "Username cannot be longer than 20 characters"),

    email: yup.string().required("Email cannot be empty").email("Invalid email format"),

    password: yup.string().trim().required("Password cannot be empty").min(5, "Password must be atleast 5 characters")
    .max(15, "Password cannot be longer than 15 characters")
});


// remember validateUser = (schema) one function it return another func
// => async(req, res, next) => { ... }
export const validateUser = (schema) => async(req, res, next) => {
    try {
        await schema.validate(req.body, {
            abortEarly: false
        });

        next();

    } catch (error) {
        return res.status(400).json({
            success: false,
            errors: error.errors,
        });
    }
}