import { type ReactNode } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

interface Props {
  children: ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="w-full flex-col">

        <Navbar />

        <main className="w-full p-6 overflow-auto">
          {children}
        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;