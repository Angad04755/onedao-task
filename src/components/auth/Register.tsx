import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RegiterSchema,
  type RegisterFormData,
} from "../schemas/RegisterSchema";

interface RegisterProps {
  OpenLogin: () => void;
}

const Register = ({ OpenLogin }: RegisterProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegiterSchema),
  });

  const handleRegister = (data: RegisterFormData) => {
    console.log(data);
  };

  return (
    <div className="w-full max-w-sm overflow-auto">

      <h1 className="text-2xl font-semibold text-center text-gray-900">
        Register to Admin Panel
      </h1>

      <p className="mb-3 text-sm text-center text-gray-500">
        Enter your phone number and password below
      </p>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="space-y-5"
      >
        {/* Email */}

        <div>
          <label className="mb-3 block text-xs font-semibold text-gray-700">
            EMAIL ID
          </label>

          <input
            type="email"
            {...register("email")}
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}

        <div>
          <label className="mb-2 block text-xs font-semibold text-gray-700">
            PASSWORD
          </label>

          <input
            type="password"
            {...register("password")}
            placeholder="Enter your password"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}

        <div>
          <label className="mb-2 block text-xs font-semibold text-gray-700">
            CONFIRM PASSWORD
          </label>

          <input
            type="password"
            {...register("confirm_password")}
            placeholder="Re-enter password"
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
          className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800"
        >
          Register
        </button>
      </form>

      <p className="mt-3 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <span
          onClick={OpenLogin}
          className="cursor-pointer font-semibold text-black hover:underline"
        >
          Login
        </span>
      </p>

    </div>
  );
};

export default Register;