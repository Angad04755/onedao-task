import login from "../../assets/login.jpg";
import { useState } from "react";

import Login from "./Login";
import Register from "./Register";
import Otp from "./Otp";

const AuthLayout = () => {
  const [openLogin, setOpenLogin] = useState(true);
  const [openRegister, setOpenRegister] = useState(false);
  const [openOtp, setOpenOtp] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">

      <div className="flex w-[780px] h-[581px] overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Left */}

        <section className="w-1/2">
          <img
            src={login}
            alt="Login"
            className="h-full w-full object-cover"
          />
        </section>

        {/* Right */}

        <section className="flex w-1/2 items-center justify-center p-10">

          {openLogin && (
            <Login
              OpenRegister={() => {
                setOpenLogin(false);
                setOpenRegister(true);
              }}
            />
          )}

          {openRegister && (
            <Register
              OpenLogin={() => {
                setOpenRegister(false);
                setOpenLogin(true);
              }}
              OpenOtp={() => {
                setOpenRegister(false);
                setOpenOtp(true);
              }}
            />
          )}

          {openOtp && (
            <Otp
              OpenLogin={() => {
                setOpenOtp(false);
                setOpenLogin(true);
              }}
            />
          )}

        </section>

      </div>

    </main>
  );
};

export default AuthLayout;