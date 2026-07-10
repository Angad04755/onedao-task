import { type RegisterFormData, RegiterSchema } from "../schemas/RegisterSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

interface RegisterProps {
  OpenLogin: () => void;
  OpenOtp: () => void;
}

const Register = ({
  OpenLogin,
  OpenOtp,
}: RegisterProps) => {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegiterSchema),
  });

  const handleRegister = () => {
    // Register API

    OpenOtp();
  };

  return (
    <div className="w-full">

      <h1 className="text-2xl text-center font-semibold text-gray-900">
        Register to Admin Panel
      </h1>

      <p className="mt-2 text-center text-sm text-gray-500">
        Enter your phone number and password below
      </p>

      <form
        onSubmit={handleSubmit(handleRegister)}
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

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Confirm Password
          </label>

          <input
            {...register("confirm_password")}
            type="password"
            placeholder="Confirm your password"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />

          {errors.confirm_password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.confirm_password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-black py-3 font-medium text-white hover:bg-gray-900"
        >
          Register
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <span
          onClick={OpenLogin}
          className="cursor-pointer font-semibold text-gray-800 hover:underline"
        >
          Login
        </span>
      </p>

    </div>
  );
};

export default Register;