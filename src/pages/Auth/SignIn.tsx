import AuthForm from "@/components/forms/AuthForm";
import { LoginSchema } from "@/utils/validation";
import { useLoginMutation } from "@/store/api/userApi";
import { setCredentials } from "@/store/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { ROUTES } from "@/constants/routes";
import { toast } from "react-toastify";

const SignIn = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [login] = useLoginMutation();
  // const { userInfo } = useSelector((state:RootState) => state.auth);

  const loginHandler = async (data: {
    email: string;
    password: string;
  }): Promise<{ success: boolean }> => {
    try {
      const res = await login(data).unwrap();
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
        formType="SIGN_IN"
        defaultValues={{ email: "", password: "" }}
        onSubmit={loginHandler}
        schema={LoginSchema}
      />
    </div>
  );
};

export default SignIn;
