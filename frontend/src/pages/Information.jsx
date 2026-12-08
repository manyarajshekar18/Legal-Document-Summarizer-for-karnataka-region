import InformationCard from "../components/InformationCard";
import { useAnalysis } from "../context/AnalysisContext";
import { useLanguage } from "../context/LanguageContext";

function Information() {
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
    <div className="information-page">
      <InformationCard information={analysis.information} />
    </div>
  );
}

export default Information;