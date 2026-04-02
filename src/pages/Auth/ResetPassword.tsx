import AuthForm from "@/components/forms/AuthForm";
import { ROUTES } from "@/constants/routes";
import {
  useForgetPasswordMutation,
  useResetPasswordMutation,
} from "@/store/api/userApi";
import { RootState } from "@/store/store";
import { ResetPasswordSchema } from "@/utils/validation";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [resetPassword] = useResetPasswordMutation();
  const [forgetPassword] = useForgetPasswordMutation();
  const email = useSelector(
    (state: RootState) => state.persistedState.auth.recoveryEmail?.email,
  );
  const [timerCount, setTimer] = React.useState(60);
  const [isResending, setIsResending] = useState(true);

  const resetPasswordHandler = async (data: {
    token: string;
    password: string;
  }): Promise<{ success: boolean }> => {
    try {
      await resetPassword(data).unwrap();
      toast.success("Password changed successfully.");
      navigate(ROUTES.SIGN_IN);
      return { success: true };
    } catch (err) {
      toast.error(err?.data?.message || err.error);
      return { success: false };
    }
  };

  const resendTokenHandler = async () => {
    if (!email) {
      toast.error("Email not found. Please restart the process.");
      navigate(ROUTES.FORGOT_PASSWORD);
      return;
    }

    setTimer(60);
    setIsResending(true);
    try {
      await forgetPassword({ email }).unwrap();
      toast.success("A new reset token has been sent to your email");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  React.useEffect(() => {
    if (!isResending) return;
    const interval = setInterval(() => {
      setTimer((lastTimerCount) => {
        if (lastTimerCount <= 1) {
          setIsResending(false);
          return 0;
        }
        return lastTimerCount - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isResending]);

  return (
    <div>
      {" "}
      <AuthForm
        formType="RESET_PASSWORD"
        defaultValues={{ token: "", password: "" }}
        onSubmit={resetPasswordHandler}
        schema={ResetPasswordSchema}
        onResendToken={resendTokenHandler}
        timerCount={timerCount}
        isResending={isResending}
      />
    </div>
  );
};

export default ResetPassword;
