import { NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Stepper() {
  const location = useLocation();
  const { t } = useLanguage();

  const steps = [
    { title: t("upload"), path: "/dashboard/upload" },
    { title: t("summary"), path: "/dashboard/summary" },
    { title: t("information"), path: "/dashboard/information" },
    { title: t("clauses"), path: "/dashboard/clauses" },
    { title: t("riskAnalysis"), path: "/dashboard/risks" },
    { title: t("aiAssistant"), path: "/dashboard/assistant" },
  ];

  const currentStep = steps.findIndex(
    (step) => location.pathname === step.path
  );

  return (
    <div className="stepper">
      {steps.map((step, index) => (
        <div className="step-item" key={step.path}>
          <NavLink to={step.path} className="step-link">
            <div
              className={`step-circle ${
                index < currentStep
                  ? "completed"
                  : index === currentStep
                  ? "active"
                  : ""
              }`}
            >
              {index < currentStep ? "✓" : index + 1}
            </div>

            <span className="step-title">{step.title}</span>
          </NavLink>

          {index !== steps.length - 1 && (
            <div
              className={`step-line ${
                index < currentStep ? "completed" : ""
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Stepper;