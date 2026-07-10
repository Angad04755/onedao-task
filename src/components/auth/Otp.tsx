import { useRef, useState } from "react";

interface OtpProps {
  OpenLogin: () => void;
}

const Otp = ({ OpenLogin }: OtpProps) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (value: string, index: number) => {

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: any,
    index: number
  ) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleVerify = () => {
    console.log(otp.join(""));
    OpenLogin();
  };

  return (
    <div className="w-full max-w-sm">

      <h1 className="text-4xl font-bold text-gray-900">
        Verify your email
      </h1>

      <p className="mt-2 text-sm text-gray-400">
        Enter the OTP from your registered email id
      </p>

      <div className="mt-8 flex justify-between">

        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={digit}
            type="text"
            inputMode="numeric"
            maxLength={1}
            onChange={(e) =>
              handleChange(e.target.value, index)
            }
            onKeyDown={(e) =>
              handleKeyDown(e, index)
            }
            className="
              h-11
              w-11
              rounded-md
              border
              border-gray-300
              text-center
              text-lg
              font-semibold
              outline-none
              transition-all
              duration-200
              focus:border-orange-500
              focus:ring-1
              focus:ring-orange-500
            "
          />
        ))}

      </div>

      <button
        onClick={handleVerify}
        className="mt-8 w-full rounded-lg bg-black py-3 text-white font-medium hover:bg-gray-900 transition"
      >
        Proceed
      </button>

      <p className="mt-6 text-center text-sm text-gray-500">
        Wrong email?{" "}
        <span
          onClick={OpenLogin}
          className="cursor-pointer font-medium text-black hover:underline"
        >
          Back to Login
        </span>
      </p>

    </div>
  );
};

export default Otp;