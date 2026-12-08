import { useLanguage } from "../context/LanguageContext";
import "./RiskCard.css";

function RiskCard({ risk }) {
  const { t } = useLanguage();

  if (!risk) return null;

  const getRiskLevel = (level) => {
    if (level === "High") return t("high");
    if (level === "Medium") return t("medium");
    if (level === "Low") return t("low");
    return level;
  };

  const getSeverityClass = (severity) => {
    if (severity === "High") return "risk-severity-high";
    if (severity === "Medium") return "risk-severity-medium";
    if (severity === "Low") return "risk-severity-low";

    return "risk-severity-medium";
  };

  const getRiskLevelClass = (level) => {
    if (level === "High") return "overall-risk-high";
    if (level === "Medium") return "overall-risk-medium";
    if (level === "Low") return "overall-risk-low";

    return "overall-risk-medium";
  };

  const risks = Array.isArray(risk.risks) ? risk.risks : [];

  return (
    <div className="risk-analysis-card">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="risk-analysis-header">

        <div>
          <h3 className="risk-analysis-title">
            ⚠️ {t("aiRiskAnalysis")}
          </h3>

          <p className="risk-analysis-description">
            {t("aiRiskDescription")}
          </p>
        </div>

      </div>


      {/* =========================================
          OVERALL RISK
      ========================================= */}

      <div className="overall-risk-section">

        <div className="overall-risk-label">
          <span className="overall-risk-icon">
            ⚠
          </span>

          <div>
            <h5>{t("overallRiskLevel")}</h5>

            <p>
              {risks.length} potential risk
              {risks.length !== 1 ? "s" : ""} identified
            </p>
          </div>
        </div>


        <span
          className={`overall-risk-badge ${getRiskLevelClass(
            risk.risk_level
          )}`}
        >
          {getRiskLevel(risk.risk_level)}
        </span>

      </div>


      {/* =========================================
          RISK TABLE
      ========================================= */}

      {risks.length > 0 ? (

        <div className="risk-table-wrapper">

          <div className="risk-table">

            {/* TABLE HEADER */}

            <div className="risk-table-header">

              <div className="risk-col-number">
                #
              </div>

              <div className="risk-col-severity">
                {t("severity")}
              </div>

              <div className="risk-col-issue">
                Risk / Issue
              </div>

              <div className="risk-col-recommendation">
                {t("recommendation")}
              </div>

            </div>


            {/* TABLE ROWS */}

            {risks.map((item, index) => (

              <div
                className="risk-table-row"
                key={index}
              >

                {/* NUMBER */}

                <div className="risk-col-number">

                  <span className="risk-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                {/* SEVERITY */}

                <div className="risk-col-severity">

                  <span
                    className={`risk-severity-badge ${getSeverityClass(
                      item.severity
                    )}`}
                  >

                    <span className="severity-dot"></span>

                    {item.severity}

                  </span>

                </div>


                {/* ISSUE */}

                <div className="risk-col-issue">

                  <div className="risk-mobile-label">
                    Risk / Issue
                  </div>

                  <p>
                    {item.issue}
                  </p>

                </div>


                {/* RECOMMENDATION */}

                <div className="risk-col-recommendation">

                  <div className="risk-mobile-label">
                    {t("recommendation")}
                  </div>

                  <p>
                    {item.recommendation}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      ) : (

        <div className="no-risks">

          <span>✓</span>

          <div>
            <strong>No significant risks identified</strong>

            <p>
              The AI did not identify any specific risks
              in the uploaded document.
            </p>
          </div>

        </div>

      )}

    </div>
  );
}

export default RiskCard;