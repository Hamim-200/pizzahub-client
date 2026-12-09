import { z } from "zod";

const businessRule = (
  data: { role: "customer" | "vendor"; businessName?: string },
  ctx: z.RefinementCtx
) => {
  if (data.role === "vendor" && (data.businessName ?? "").trim().length < 2) {
    ctx.addIssue({
      code: "custom",
      path: ["businessName"],
      message: "Restaurant name is required for vendors",
    });
  }
};

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
    email: z.email("Please enter a valid email address"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[A-Z]/, "Password needs one uppercase letter")
      .regex(/[a-z]/, "Password needs one lowercase letter"),
    role: z.enum(["customer", "vendor"]),
    businessName: z.string().trim().max(100).optional(),
  })
  .superRefine(businessRule);

export type SignUpValues = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type SignInValues = z.infer<typeof signInSchema>;