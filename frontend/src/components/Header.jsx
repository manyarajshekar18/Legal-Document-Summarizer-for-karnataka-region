import { FaBell, FaChevronDown } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

function Header() {
  const { language, setLanguage, t } = useLanguage();

  // Get currently logged-in user safely
  const storedUser = localStorage.getItem("currentUser");

  let currentUser = {};

  try {
    currentUser = storedUser
      ? JSON.parse(storedUser)
      : {};
  } catch (error) {
    console.error("Invalid currentUser data:", error);
    currentUser = {};
  }

  const userName = currentUser.name || "User";

  return (
    <header className="header">

      <div className="header-left">

        <span className="header-tag">
          {t("aiPoweredLegalAnalysis")}
        </span>

        <h1>
          {t("welcomeBack")} 👋
        </h1>

        <p>
          {t("analyzeUnderstand")}
        </p>

      </div>


      <div className="header-right">

        {/* Language Switcher */}
        <div className="language-switcher">

          <button
            type="button"
            className={
              language === "en"
                ? "language-btn active"
                : "language-btn"
            }
            onClick={() => setLanguage("en")}
          >
            English
          </button>

          <span className="language-divider">
            |
          </span>

          <button
            type="button"
            className={
              language === "kn"
                ? "language-btn active"
                : "language-btn"
            }
            onClick={() => setLanguage("kn")}
          >
            ಕನ್ನಡ
          </button>

        </div>


        {/* Notification */}
        <button className="notification-btn">

          <FaBell />

          <span className="notification-count">
            2
          </span>

        </button>


        {/* User Profile */}
        <div className="user-profile">

          <div className="avatar">
            {userName.charAt(0).toUpperCase()}
          </div>

          <div className="user-info">

            <span className="user-name">
              {userName}
            </span>

            <span className="user-role">
              Legal Analyst
            </span>

          </div>

          <FaChevronDown className="dropdown-icon" />

        </div>

      </div>

    </header>
  );
}

export default Header;