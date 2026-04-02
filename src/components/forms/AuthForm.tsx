import { zodResolver } from "@hookform/resolvers/zod";
import { DefaultValues, Path, SubmitHandler, useForm } from "react-hook-form";
import { z, ZodType } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { useState } from "react";

type AuthFormProps<TSchema extends ZodType> = {
  schema: TSchema;
  formType: "SIGN_IN" | "SIGN_UP" | "FORGOT_PASSWORD" | "RESET_PASSWORD";
  defaultValues: z.infer<TSchema>;
  onSubmit: (data: z.infer<TSchema>) => Promise<{ success: boolean }>;
  onResendToken?: () => Promise<void>;
  timerCount?: number;
  isResending?: boolean;
};

const AuthForm = <TSchema extends ZodType>({
  schema,
  formType,
  defaultValues,
  onSubmit,
  onResendToken,
  timerCount,
  isResending = false,
}: AuthFormProps<TSchema>) => {
  type FormData = z.infer<TSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(schema) as any,
    defaultValues: defaultValues as DefaultValues<FormData>,
  });

  const buttonText =
    formType === "SIGN_IN"
      ? "Sign In"
      : formType === "SIGN_UP"
        ? "Sign Up"
        : "Submit";
  const isSignIn = formType === "SIGN_IN";
  const isForgotPassword = formType === "FORGOT_PASSWORD";
  const isResetPassword = formType === "RESET_PASSWORD";

  const handleSubmit: SubmitHandler<FormData> = async (data) => {
    await onSubmit(data);
  };

  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  const togglePasswordVisibility = (fieldName: string) => {
    setShowPassword((prev) => ({
      ...prev,
      [fieldName]: !prev[fieldName],
    }));
  };

  const isPasswordField = (fieldName: string) => {
    return fieldName.includes("password");
  };

  return (
    <div className=" bg-white shadow-xl flex items-center justify-center p-8 relative overflow-hidden rounded-2xl text-black">
      {/* main contianer */}
      <div className="w-full max-w-md relative z-10 ">
        {/* Heading */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-20 rounded-lg flex items-center justify-center">
              <img src="/images/zero.png" alt="Zero Lifestyle Logo" />
            </div>
          </div>
          <p className=" text-md font-semibold">
            {isSignIn
              ? "Welcome to Zero Lifestyle!"
              : isForgotPassword
                ? "Forgot Password"
                : isResetPassword
                  ? "Reset Password"
                  : "Create your account"}
          </p>
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-2.5"
          >
            {Object.keys(defaultValues).map((field) => (
              <FormField
                key={field}
                control={form.control}
                name={field as Path<FormData>}
                render={({ field }) => (
                  <FormItem className="flex w-full flex-col">
                    <FormLabel>
                      {field.name === "email"
                        ? "Email Address"
                        : field.name.charAt(0).toUpperCase() +
                          field.name.slice(1)}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          required
                          type={
                            isPasswordField(field.name) &&
                            showPassword[field.name]
                              ? "text"
                              : isPasswordField(field.name)
                                ? "password"
                                : "text"
                          }
                          className="w-full rounded p-2 border-black pr-10"
                          placeholder={
                            isPasswordField(field.name) ? "••••••••" : field.name === "email" ? "Email" :""
                          }
                          {...field}
                        />
                        {isPasswordField(field.name) && (
                          <button
                            type="button"
                            onClick={() => togglePasswordVisibility(field.name)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            {showPassword[field.name] ? (
                              <EyeOff size={20} />
                            ) : (
                              <Eye size={20} />
                            )}
                          </button>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}

            {formType === "SIGN_IN" && (
              <p className="flex justify-end text-gray-700 text-sm">
                <Link to={ROUTES.FORGOT_PASSWORD}>Forgot Password?</Link>
              </p>
            )}

            <Button
              disabled={form.formState.isSubmitting}
              className=" w-full rounded px-4 py-3 bg-black text-white hover:bg-gray-900 hover:text-white cursor-pointer"
            >
              {form.formState.isSubmitting
                ? buttonText === "Sign In"
                  ? "Signing In..."
                  : "Signing Up"
                : buttonText}
            </Button>

            {formType === "SIGN_IN" ? (
              <p className="text-center text-sm">
                Don't have an account?
                <Link
                  to={ROUTES.SIGN_UP}
                  className="font-semibold hover:underline"
                >
                  {" "}
                  Sign Up
                </Link>
              </p>
            ) : (
              formType === "SIGN_UP" && (
                <p className="text-center text-sm">
                  Already have an account?
                  <Link
                    to={ROUTES.SIGN_IN}
                    className=" font-semibold hover:underline"
                  >
                    {" "}
                    Sign In
                  </Link>
                </p>
              )
            )}

            {formType === "RESET_PASSWORD" && (
              <p className="text-center text-sm">
                Didn't receive code?
                <button
                  type="button"
                  onClick={onResendToken}
                  disabled={isResending}
                  className="ml-2 font-semibold  hover:underline disabled:opacity-50"
                >
                  {isResending
                    ? `Resend token in ${timerCount}s`
                    : "Resend token"}
                </button>
              </p>
            )}
          </form>
        </Form>
      </div>
    </div>
  );
};

export default AuthForm;
