import {
  FaFileUpload,
  FaRobot,
  FaFileAlt,
  FaBalanceScale,
  FaShieldAlt,
  FaComments,
} from "react-icons/fa";

import { useLanguage } from "../../context/LanguageContext";

function WorkflowSection() {
  const { t } = useLanguage();

  const steps = [
    {
      icon: <FaFileUpload />,
      title: t("workflowUpload"),
      desc: t("workflowUploadDesc"),
    },
    {
      icon: <FaRobot />,
      title: t("workflowAIAnalysis"),
      desc: t("workflowAIAnalysisDesc"),
    },
    {
      icon: <FaFileAlt />,
      title: t("workflowSummary"),
      desc: t("workflowSummaryDesc"),
    },
    {
      icon: <FaBalanceScale />,
      title: t("workflowClauses"),
      desc: t("workflowClausesDesc"),
    },
    {
      icon: <FaShieldAlt />,
      title: t("workflowRisk"),
      desc: t("workflowRiskDesc"),
    },
    {
      icon: <FaComments />,
      title: t("workflowAssistant"),
      desc: t("workflowAssistantDesc"),
    },
  ];

  return (
    <div className="mb-5">

      <h2 className="fw-bold mb-4">
        {t("howItWorks")}
      </h2>

      <div className="row align-items-center">

        {steps.map((step, index) => (
          <div className="col text-center" key={index}>

            <div
              className="mx-auto rounded-circle d-flex align-items-center justify-content-center shadow-sm"
              style={{
                width: "75px",
                height: "75px",
                background: "#fff",
                color: "#841013",
                fontSize: "28px",
              }}
            >
              {step.icon}
            </div>

            <h5 className="mt-3 fw-bold">
              {step.title}
            </h5>

            <p className="text-muted small">
              {step.desc}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default WorkflowSection;