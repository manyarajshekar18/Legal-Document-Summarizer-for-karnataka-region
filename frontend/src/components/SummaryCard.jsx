import { useLanguage } from "../context/LanguageContext";

function SummaryCard({ summary }) {
  const { t } = useLanguage();

  return (
    <div className="card shadow border-0 rounded-4 mt-4">
      <div className="card-header bg-white border-0 pt-4 px-4">
        <h3 className="mb-2">
          📄 {t("documentSummary")}
        </h3>
        <p className="text-muted mb-0">
          {t("aiGeneratedSummary")}
        </p>
      </div>
      <div className="card-body px-4 pb-4">
        <div
          className="p-4 rounded-4"
          style={{
            background: "#fafafa",
            border: "1px solid #e9ecef"
          }}
        >
          <p
  className="mb-0"
  style={{
    lineHeight: "1.9",
    fontSize: "16px",
    whiteSpace: "pre-line",
  }}
>
  {summary}
</p>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;