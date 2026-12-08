import {
  FaHome,
  FaUpload,
  FaFileAlt,
  FaClipboardList,
  FaBalanceScale,
  FaShieldAlt,
  FaRobot,
  FaCode,
  FaBook,
  FaLandmark,
  FaBell,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import sidebarLegal from "../assets/sidebar-legal.png";

function Sidebar() {
  const { t } = useLanguage();

  const menuItems = [
    {
      title: t("dashboard"),
      icon: <FaHome />,
      path: "/dashboard",
    },
    {
      title: t("uploadDocument"),
      icon: <FaUpload />,
      path: "/dashboard/upload",
    },
    {
      title: t("summary"),
      icon: <FaFileAlt />,
      path: "/dashboard/summary",
    },
    {
      title: t("extractedInformation"),
      icon: <FaClipboardList />,
      path: "/dashboard/information",
    },
    {
      title: t("clauses"),
      icon: <FaBalanceScale />,
      path: "/dashboard/clauses",
    },
    {
      title: t("riskAnalysis"),
      icon: <FaShieldAlt />,
      path: "/dashboard/risks",
    },
    {
      title: t("aiAssistant"),
      icon: <FaRobot />,
      path: "/dashboard/assistant",
    },
    {
      title: t("documentComparison"),
      icon: <FaCode />,
      path: "/dashboard/comparison",
    },
    {
      title: t("legalResearch"),
      icon: <FaBook />,
      path: "/dashboard/legal-rag",
    },
    {
  title: "Action Guide",
  icon: <FaLandmark />,
  path: "/dashboard/government-explainer",
},
    {
      title: t("karnatakaNotifications"),
      icon: <FaBell />,
      path: "/dashboard/notifications",
    },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-circle">
          ⚖️
        </div>

        <div className="logo-text">
          <h2>{t("LegalEase")}</h2>
          <p>{t("Legal Analyzer")}</p>
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            <span className="icon">
              {item.icon}
            </span>

            <span className="menu-text">
              {item.title}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-image">
        <img
          src={sidebarLegal}
          alt="Legal Illustration"
        />
      </div>

    </aside>
  );
}

export default Sidebar;