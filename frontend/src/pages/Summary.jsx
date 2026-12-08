import SummaryCard from "../components/SummaryCard";
import { useAnalysis } from "../context/AnalysisContext";
import { useLanguage } from "../context/LanguageContext";

function Summary() {
  const { analysis, fileName } = useAnalysis();
  const { t } = useLanguage();

  if (!analysis) {
    return (
      <div className="alert alert-warning">
        {t("uploadDocumentFirst")}
      </div>
    );
  }

  // =========================================================
  // DOCUMENT ANALYSIS SCORE
  // =========================================================

  const calculateAnalysisScore = () => {
    let score = 0;

    // Document type identified
    if (analysis.document_type) {
      score += 20;
    }

    // Summary generated
    if (
      analysis.summary &&
      analysis.summary.trim().length > 0
    ) {
      score += 20;
    }

    // Important information extracted
    if (
      analysis.information &&
      Object.keys(analysis.information).length > 0
    ) {
      score += 20;
    }

    // Clauses identified
    if (
      analysis.clauses &&
      Array.isArray(analysis.clauses) &&
      analysis.clauses.length > 0
    ) {
      score += 20;
    }

    // Risk analysis available
    if (
      analysis.risks &&
      (
        Array.isArray(analysis.risks)
          ? analysis.risks.length > 0
          : Object.keys(analysis.risks).length > 0
      )
    ) {
      score += 20;
    }

    return score;
  };

  const analysisScore = calculateAnalysisScore();

  return (
    <div className="summary-page">

      {/* =====================================================
          DOCUMENT ANALYSIS SCORE
      ===================================================== */}

      <div className="card shadow border-0 rounded-4 mb-4">

        <div className="card-body p-4">

          <div className="row align-items-center">

            {/* Score */}

            <div className="col-md-4 text-center">

              <div
                className="mx-auto d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "130px",
                  height: "130px",
                  background: "#fff5f5",
                  border: "8px solid #841013",
                }}
              >

                <div>

                  <h1
                    className="fw-bold mb-0"
                    style={{
                      color: "#841013",
                    }}
                  >
                    {analysisScore}%
                  </h1>

                </div>

              </div>

            </div>

            {/* Description */}

            <div className="col-md-8 mt-4 mt-md-0">

              <h3 className="fw-bold mb-2">
                📊 Document Analysis Score
              </h3>

              <p className="text-muted mb-2">
                This score represents how completely the
                uploaded document was processed and analyzed
                by the system.
              </p>

              <span
                className="badge px-3 py-2"
                style={{
                  background: "#841013",
                  color: "#ffffff",
                }}
              >
                ✓ Analysis Completed
              </span>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          UPLOADED DOCUMENT
      ===================================================== */}

      <div className="card shadow border-0 rounded-4 mb-4">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>

              <h4 className="fw-bold mb-1">
                📄 {t("uploadedDocument")}
              </h4>

              <p className="text-muted mb-0">
                Document processing information
              </p>

            </div>

            <span className="badge bg-success px-3 py-2">
              ✓ {t("successfullyAnalyzed")}
            </span>

          </div>


          <div className="row g-4">

            {/* File Name */}

            <div className="col-md-6">

              <div
                className="p-3 rounded-4"
                style={{
                  background: "#fafafa",
                  border: "1px solid #e9ecef",
                }}
              >

                <small className="text-muted d-block mb-1">
                  {t("fileName")}
                </small>

                <strong>
                  {fileName || "Not Available"}
                </strong>

              </div>

            </div>


            {/* Document Type */}

            <div className="col-md-6">

              <div
                className="p-3 rounded-4"
                style={{
                  background: "#fafafa",
                  border: "1px solid #e9ecef",
                }}
              >

                <small className="text-muted d-block mb-1">
                  {t("documentType")}
                </small>

                <strong>
                  {analysis.document_type || "Not Available"}
                </strong>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          DOCUMENT SUMMARY
      ===================================================== */}

      <SummaryCard
        summary={analysis.summary}
      />

    </div>
  );
}

export default Summary;