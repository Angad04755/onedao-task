import { Routes, Route } from "react-router-dom";
import DashboardHome from "../components/Home/DasboardHome";

const AppRoutes = () => {
  return (
      <Routes>

          <Route
            path="/"
            element={<DashboardHome />}
          />

      </Routes>

  );
};

export default AppRoutes;