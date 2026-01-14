const { z } = require("zod");

// creating a zod schema for user registration validation

const signupSchema = z.object({
  username: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(3, { message: "Name must have min 3 characters" })
    .max(25, { message: "Name can not exceed 25 characters" }),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email Credentials" })
    .max(50, { message: "Email must be less 50 characters" }),
  phone: z
    .string({ required_error: "Phone number is needed" })
    .trim()
    .min(10, { message: "Phone number must be 10 characters" })
    .max(10, { message: "Phone number must be 10 characters" }),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be 6 characters min" })
    .max(20, { message: "Password must be less 20 characters" }),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email " })
    .max(30, { message: "Email must not exceed 30 characters" }),

  password: z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be 6 characters min" })
    .max(20, { message: "Password must be less 20 characters" }),
});

const contactSchema = z.object({
  username: z 
    .string({ required_error: "Name is required" })
    .trim()
    .min(3, { message: "Name must have min 3 characters" })
    .max(25, { message: "Name can not exceed 25 characters" }),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email Credentials" })
    .max(50, { message: "Email must be less 50 characters" }),
  message: z
    .string({ required_error: "Message is required" })
    .trim()
    .min(10, { message: "Message must have min 10 characters" })
    .max(500, { message: "Message can not exceed 500 characters" }),
});

module.exports = { signupSchema, loginSchema, contactSchema };
