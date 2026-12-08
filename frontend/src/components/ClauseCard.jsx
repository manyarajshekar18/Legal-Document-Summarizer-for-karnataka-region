import { useLanguage } from "../context/LanguageContext";

function ClauseCard({ clauses, classifications = [] }) {
  const { t } = useLanguage();

  if (!clauses || clauses.length === 0) return null;

  return (
    <div className="card shadow border-0 rounded-4 mt-4">
      <div className="card-header bg-white border-0 pt-4 px-4">
        <h3 className="mb-2">
          📚 {t("importantClauses")}
        </h3>

        <p className="text-muted mb-0">
          {t("importantClausesDescription")}
        </p>
      </div>

      <div className="card-body px-4 pb-4">
        <div className="row">
          {clauses.map((clause, index) => {
            const cls = classifications[index];

            return (
              <div className="col-lg-6 mb-4" key={index}>
                <div
                  className="h-100 p-4 rounded-4"
                  style={{
                    border: "1px solid #e9ecef",
                    background: "#fafafa",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <h5
                      className="fw-bold mb-3"
                      style={{ color: "#841013" }}
                    >
                      {clause.title}
                    </h5>

                    {cls && (
                      <span className="badge bg-light text-dark border">
                        ML: {cls.category}
                      </span>
                    )}
                  </div>

                  <hr />

                  <p
                    className="mb-0"
                    style={{
                      lineHeight: "1.8",
                      color: "#495057",
                    }}
                  >
                    {clause.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ClauseCard;