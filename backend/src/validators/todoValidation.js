import yup from "yup";

export const todoValidationSchema = yup.object({
    title: yup
    .string()
    .trim()
    .min(3, "Title must be atleast 3 characters")
    .max(30, "Title cannot be more than 30 characters")
    .required("Title cannot be empty")
})

export const validateTodo = (schema) => async(req, res, next) => {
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