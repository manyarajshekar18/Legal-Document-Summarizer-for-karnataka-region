import ClauseCard from "../components/ClauseCard";
import { useAnalysis } from "../context/AnalysisContext";
import { useLanguage } from "../context/LanguageContext";

function Clauses() {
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
    <div className="clauses-page">
      <ClauseCard clauses={analysis.clauses} classifications={analysis.clause_classification || []} />
    </div>
  );
}

export default Clauses;