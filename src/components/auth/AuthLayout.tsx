import login from "../../assets/login.jpg";
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

const AuthLayout = () => {
  const [openRegister, setOpenRegister] = useState(false);
  const [openLogin, setOpenLogin] = useState(true);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">

      <div className="flex w-[780px] h-[581px] overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Left */}
        <section className="w-[50vw]">
          <img
            src={login}
            alt="Login"
            className="h-full w-full object-cover"
          />
        </section>

        {/* Right */}
        <section className="flex w-[50vw] p-10">
            {openLogin && (
          <Login OpenRegister={() => {setOpenRegister(true), setOpenLogin(false)}}/>
            )}
            {openRegister && (
                <Register OpenLogin={() => {setOpenLogin(true), setOpenRegister(false)}}/>
            )}
        </section>

      </div>

    </main>
  );
};

export default AuthLayout;