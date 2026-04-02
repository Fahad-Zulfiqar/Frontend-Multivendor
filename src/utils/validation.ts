import { z } from "zod";

export const SignUpSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Please provide a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
 
});

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Please provide a valid email address." }),
  password: z.string().min(6, { message: "Password is required." }),
});

export const UpdateProfileSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .optional(),
  email: z.string().email().optional(),
});

export const UpdateProfilePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, { message: "Current password is required." }),
  newPassword: z
    .string()
    .min(6, { message: "New password must be at least 6 characters." }),
});

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Please provide a valid email address." }),
});

export const ResetPasswordSchema = z.object({
  token: z.string(),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

//  Shop Validation Schemas

export const CreateShopSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Shop name is required." })
    .min(3, { message: "Shop name must be at least 3 characters." })
    .max(50, { message: "Shop name must not exceed 50 characters." })
    .trim(),
  shopImage: z.string().optional(),
  address: z
    .string()
    .max(200, { message: "Address must not exceed 200 characters." })
    .optional()
    .or(z.literal("")),
});

export const UpdateShopSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Shop name must be at least 3 characters." })
    .max(50, { message: "Shop name must not exceed 50 characters." })
    .trim()
    .optional(),
  address: z
    .string()
    .max(200, { message: "Address must not exceed 200 characters." })
    .optional()
    .or(z.literal("")),
});

// order validation Schemas

export const CreateOrderSchema = z.object({
  shippingAddress: z
    .string()
    .min(1, { message: "Shipping address is required." })
    .min(10, { message: "Shipping address must be at least 10 characters." })
    .max(500, { message: "Shipping address must not exceed 500 characters." })
    .trim(),
  shippingPhone: z
    .string()
    .min(1, { message: "Phone number is required." })
    .regex(/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/, {
      message: "Please provide a valid phone number.",
    }),
});

export const UpdateOrderStatusSchema = z.object({
  orderStatus: z
    .enum(["pending", "completed", "cancelled"])
    .refine(
      (status) => ["pending", "completed", "cancelled"].includes(status),
      {
        message:
          "Order status must be one of: pending, completed, or cancelled.",
      },
    ),
});

// Category Validation Schema

export const CreateCategorySchema = z.object({
  categoryName: z
    .string()
    .min(1, { message: "Category name is required." })
    .min(3, { message: "Category name must be at least 3 characters." })
    .max(100, { message: "Category name must not exceed 100 characters." })
    .trim(),
});

export const UpdateCategorySchema = z.object({
  categoryName: z
    .string()
    .min(3, { message: "Category name must be at least 3 characters." })
    .max(100, { message: "Category name must not exceed 100 characters." })
    .trim()
    .optional(),
});
