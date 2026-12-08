import RiskCard from "../components/RiskCard";
import { useAnalysis } from "../context/AnalysisContext";
import { useLanguage } from "../context/LanguageContext";

function RiskAnalysis() {
  const { analysis } = useAnalysis();
  const { t } = useLanguage();

  if (!analysis) {
    return (
      <div className="alert alert-warning">
        {t("uploadDocumentFirst")}
      </div>
    );
  }

  return (
    <div className="risk-page">
      <RiskCard risk={analysis.risk_analysis} />
    </div>
  );
}

export default RiskAnalysis;