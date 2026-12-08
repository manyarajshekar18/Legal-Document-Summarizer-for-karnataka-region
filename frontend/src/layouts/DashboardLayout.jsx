import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Stepper from "../components/Stepper";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="dashboard-main">

        {/* Header */}
        <Header />

        {/* Stepper */}
        <Stepper />

        {/* Dynamic Page Content */}
        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;