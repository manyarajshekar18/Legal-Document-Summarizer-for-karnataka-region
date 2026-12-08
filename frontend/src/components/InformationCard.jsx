import { useLanguage } from "../context/LanguageContext";

function InformationCard({ information }) {
  const { t } = useLanguage();

  if (!information) return null;

  const translateField = (key) => {
    const fieldKey = key.toLowerCase().replace(/\s+/g, "_");
    return t(`field_${fieldKey}`) !== `field_${fieldKey}`
      ? t(`field_${fieldKey}`)
      : key.replace(/_/g, " ");
  };

  return (
    <div className="card shadow border-0 rounded-4 mt-4">
      <div className="card-header bg-white border-0 pt-4 px-4">
        <h3 className="mb-2">
          📋 {t("extractedInformationTitle")}
        </h3>
        <p className="text-muted mb-0">
          {t("extractedInformationDescription")}
        </p>
      </div>
      <div className="card-body px-4 pb-4">
        <div className="row">
          {Object.entries(information).map(([key, value]) => (
            <div className="col-lg-6 mb-4" key={key}>
              <div
                className="h-100 p-4 rounded-4"
                style={{
                  border: "1px solid #e9ecef",
                  background: "#fafafa",
                }}
              >
                <h6
                  className="fw-bold text-uppercase mb-3"
                  style={{ color: "#841013" }}
                >
                  {translateField(key)}
                </h6>
                <p
                  className="mb-0"
                  style={{
                    lineHeight: "1.8",
                    color: "#495057",
                  }}
                >
                  {value ? value.toString() : t("notAvailable")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default InformationCard;