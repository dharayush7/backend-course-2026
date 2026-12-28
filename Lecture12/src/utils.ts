import z from "zod";

// interface Response {
//   message: string;
//   success: boolean;
// }

const nameRegex = /^[a-zA-Z\s]+$/;

// export function checkName(name: string): Response {
//   if (typeof name !== "string") {
//     return {
//       message: "name should be a string",
//       success: false,
//     };
//   }

//   if (name.trim().length < 3) {
//     return {
//       message: "name should be atleast 3 character long",
//       success: false,
//     };
//   }

//   if (!nameRegex.test(name.trim())) {
//     return {
//       message: "Invalid name",
//       success: false,
//     };
//   }

//   return {
//     message: "",
//     success: true,
//   };
// }

//  -------------------zod--------------------

// export const nameSchema = z
//   .string("name should be a string")
//   .trim()
//   .min(3, "name should be atleast 3 character long")
//   .regex(nameRegex, "Invalid name");

//   ----------------Object Schema----------

export const userValidationSchema = z.object({
  name: z
    .string("name should be a string")
    .trim()
    .min(3, "name should be atleast 3 character long")
    .regex(nameRegex, "Invalid name"),
  age: z
    .number("Age should be number")
    .min(1, "Age cannot be negative or zero")
    .max(120, "Age cannot exceed 120+"),
  email: z.string().trim().email("Invalid email"),
});

export type User = z.infer<typeof userValidationSchema>;
