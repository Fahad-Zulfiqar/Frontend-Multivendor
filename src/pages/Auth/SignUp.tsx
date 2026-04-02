import AuthForm from "@/components/forms/AuthForm";
import { ROUTES } from "@/constants/routes";
import { setCredentials } from "@/store/slices/authSlice";
import { useRegisterMutation } from "@/store/api/userApi";
import { AppDispatch } from "@/store/store";
import { SignUpSchema } from "@/utils/validation";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SignUp = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [register] = useRegisterMutation();

  const signUpHandler = async (data: {
    name: string;
    email: string;
    password: string;
  }): Promise<{ success: boolean }> => {
    try {
      const res = await register(data).unwrap();
      dispatch(setCredentials(res));
      navigate(ROUTES.HOME);
      return { success: true };
    } catch (err) {
      toast.error(err?.data?.message || err.error);
      return { success: false };
    }
  };
  return (
    <div>
      <AuthForm
        formType="SIGN_UP"
        defaultValues={{ name: "", email: "", password: "" }}
        onSubmit={signUpHandler}
        schema={SignUpSchema}
      />
    </div>
  );
};

export default SignUp;
