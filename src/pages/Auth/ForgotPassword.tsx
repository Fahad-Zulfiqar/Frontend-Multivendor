import AuthForm from "@/components/forms/AuthForm";
import { ROUTES } from "@/constants/routes";
import { recoveryEmail } from "@/store/slices/authSlice";
import { useForgetPasswordMutation } from "@/store/api/userApi";
import { AppDispatch } from "@/store/store";
import { ForgotPasswordSchema } from "@/utils/validation";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [forgetPassword] = useForgetPasswordMutation();


  const forgotPasswordHandler = async (data: {
    email: string;
  }): Promise<{ success: boolean }> => {
    try {
      const res = await forgetPassword(data).unwrap();
      dispatch(recoveryEmail(res.data));
      toast.success("Reset token sent to your email.");
      navigate(ROUTES.RESET_PASSWORD);
      return { success: true };
    } catch (err) {
      toast.error(err?.data?.message || err.error);
      return { success: false };
    }
  };

  return (
    <div>
      <AuthForm
        formType="FORGOT_PASSWORD"
        defaultValues={{ email: "" }}
        onSubmit={forgotPasswordHandler}
        schema={ForgotPasswordSchema}
      />
    </div>
  );
};

export default ForgotPassword;
