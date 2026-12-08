import {
  FaFileAlt,
  FaClipboardList,
  FaBalanceScale,
  FaShieldAlt,
  FaRobot,
} from "react-icons/fa";

import { useLanguage } from "../../context/LanguageContext";

function FeaturesSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <FaFileAlt />,
      title: t("featureAISummary"),
      description: t("featureAISummaryDesc"),
    },
    {
      icon: <FaClipboardList />,
      title: t("featureInformationExtraction"),
      description: t("featureInformationExtractionDesc"),
    },
    {
      icon: <FaBalanceScale />,
      title: t("featureClauseDetection"),
      description: t("featureClauseDetectionDesc"),
    },
    {
      icon: <FaShieldAlt />,
      title: t("featureRiskAnalysis"),
      description: t("featureRiskAnalysisDesc"),
    },
    {
      icon: <FaRobot />,
      title: t("featureAIAssistant"),
      description: t("featureAIAssistantDesc"),
    },
  ];

  return (
    <div className="mb-5">

      <h2 className="fw-bold mb-4">
        {t("powerfulAIFeatures")}
      </h2>

      <div className="row g-4">

        {features.map((feature, index) => (
          <div
            className="col-lg-4 col-md-6"
            key={index}
          >

            <div
              className="card border-0 shadow-sm rounded-4 h-100"
              style={{
                transition: "0.3s",
                cursor: "pointer",
              }}
            >

              <div className="card-body p-4">

                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: "70px",
                    height: "70px",
                    background: "#fdf2f2",
                    color: "#841013",
                    fontSize: "28px",
                  }}
                >
                  {feature.icon}
                </div>

                <h4 className="fw-bold mb-3">
                  {feature.title}
                </h4>

                <p
                  className="text-muted"
                  style={{
                    lineHeight: "1.8",
                  }}
                >
                  {feature.description}
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default FeaturesSection;