import { Routes, Route } from "react-router-dom";
import DashboardHome from "../components/Home/DasboardHome";
import AuthLayout from "../components/auth/AuthLayout";
const AppRoutes = () => {
  return (
      <Routes>

          <Route
            path="/"
            element={<DashboardHome/>}/>
            <Route path="/login" element={<AuthLayout/>}/> 

      </Routes>

  );
};

export default AppRoutes;