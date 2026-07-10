import { type LoginFormData, LoginSchema } from "../schemas/LoginSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

interface LoginProps {
  OpenRegister: () => void;
}

const Login = ({ OpenRegister }: LoginProps) => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
  });

  const handleLogin = () => {
    // Login API

    navigate("/");
  };

  return (
    <div className="w-full">

      <h1 className="text-2xl text-center font-semibold text-gray-900">
        Log In to Admin Panel
      </h1>

      <p className="mt-2  text-center text-sm text-gray-500">
        Enter your email id and password below
      </p>

      <form
        onSubmit={handleSubmit(handleLogin)}
        className="mt-8 space-y-5"
      >

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Email
          </label>

          <input
            {...register("email")}
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Password
          </label>

          <input
            {...register("password")}
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-black py-3 font-medium text-white hover:bg-gray-900"
        >
          Login
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <span
          onClick={OpenRegister}
          className="cursor-pointer font-semibold text-gray-800 hover:underline"
        >
          Register
        </span>
      </p>

    </div>
  );
};

export default Login;