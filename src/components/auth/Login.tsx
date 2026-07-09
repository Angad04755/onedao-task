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
    navigate("/");
  };

  return (
    <div className="w-full max-w-sm">

      <h1 className="mb-2 text-2xl font-semibold text-center text-gray-900">
        Log In to Admin Panel
      </h1>

      <p className="mb-8 text-sm text-center text-gray-500">
        Enter your email id and password below
      </p>

      <form
        onSubmit={handleSubmit(handleLogin)}
        className="space-y-5"
      >
        <div>
          <label className="mb-2 block text-xs font-semibold text-gray-700">
            EMAIL ID
          </label>

          <input
            type="email"
            {...register("email")}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
            placeholder="Enter your email"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold text-gray-700">
            PASSWORD
          </label>

          <input
            type="password"
            {...register("password")}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
            placeholder="Enter your password"
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-3 w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800"
        >
          Log In
        </button>
      </form>

      <p className="mt-3 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <span
          onClick={OpenRegister}
          className="cursor-pointer font-semibold text-black hover:underline"
        >
          Register
        </span>
      </p>

    </div>
  );
};

export default Login;