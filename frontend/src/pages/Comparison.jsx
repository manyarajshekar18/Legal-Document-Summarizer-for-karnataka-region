import { useState } from "react";
import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";

function Comparison() {
  const { t } = useLanguage();

  const [a, setA] = useState(null);
  const [b, setB] = useState(null);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const compare = async () => {
    if (!a || !b) {
      setError(t("selectBothDocuments"));
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const form = new FormData();

      form.append("file_a", a);
      form.append("file_b", b);

      const response = await API.post(
        "/compare",
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.status !== "success") {
        throw new Error(
          response.data.message ||
            t("comparisonFailed")
        );
      }

      setResult(response.data);

    } catch (e) {
      setError(
        e.response?.data?.message ||
          e.message ||
          t("comparisonFailed")
      );
    } finally {
      setLoading(false);
    }
  };


  const getFileSize = (file) => {
    if (!file) return "";

    const kb = file.size / 1024;

    if (kb < 1024) {
      return `${Math.round(kb)} KB`;
    }

    return `${(kb / 1024).toFixed(1)} MB`;
  };


  return (
    <div className="comparison-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="page-header">

        <h2>
          {t("documentComparison")}
        </h2>

        <p>
          Compare two versions of a document and
          understand the important changes.
        </p>

      </div>


      {/* =====================================================
          UPLOAD CARD
          ===================================================== */}

      <div className="comparison-upload-card">

        <div className="comparison-files-row">

          {/* PREVIOUS DOCUMENT */}

          <div className="comparison-file-card previous-file">

            <div className="comparison-file-heading">

              <div className="comparison-file-badge previous-badge">
                A
              </div>

              <div>
                <h4>
                  Previous Document
                </h4>

                <p>
                  Earlier version of your document
                </p>
              </div>

            </div>


            {a ? (

              <div className="selected-file-box">

                <div className="file-type-icon previous-file-icon">
                  📄
                </div>

                <div className="selected-file-info">

                  <strong>
                    {a.name}
                  </strong>

                  <span>
                    {a.type?.split("/")[1]?.toUpperCase() ||
                      "FILE"}{" "}
                    • {getFileSize(a)}
                  </span>

                </div>

                <button
                  type="button"
                  className="remove-file-button"
                  onClick={() => setA(null)}
                >
                  ×
                </button>

              </div>

            ) : (

              <label className="comparison-file-picker">

                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={(e) =>
                    setA(
                      e.target.files?.[0] || null
                    )
                  }
                />

                <span className="picker-icon">
                  📄
                </span>

                <strong>
                  Choose Previous Document
                </strong>

                <small>
                  PDF, JPG, JPEG, PNG or WEBP
                </small>

              </label>

            )}

          </div>


          {/* UPDATED DOCUMENT */}

          <div className="comparison-file-card updated-file">

            <div className="comparison-file-heading">

              <div className="comparison-file-badge updated-badge">
                B
              </div>

              <div>
                <h4>
                  Updated Document
                </h4>

                <p>
                  Latest version of your document
                </p>
              </div>

            </div>


            {b ? (

              <div className="selected-file-box">

                <div className="file-type-icon updated-file-icon">
                  📄
                </div>

                <div className="selected-file-info">

                  <strong>
                    {b.name}
                  </strong>

                  <span>
                    {b.type?.split("/")[1]?.toUpperCase() ||
                      "FILE"}{" "}
                    • {getFileSize(b)}
                  </span>

                </div>

                <button
                  type="button"
                  className="remove-file-button"
                  onClick={() => setB(null)}
                >
                  ×
                </button>

              </div>

            ) : (

              <label className="comparison-file-picker">

                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={(e) =>
                    setB(
                      e.target.files?.[0] || null
                    )
                  }
                />

                <span className="picker-icon">
                  📄
                </span>

                <strong>
                  Choose Updated Document
                </strong>

                <small>
                  PDF, JPG, JPEG, PNG or WEBP
                </small>

              </label>

            )}

          </div>

        </div>


        {/* COMPARE BUTTON */}

        <div className="comparison-action">

          <button
            className="comparison-button"
            onClick={compare}
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="comparison-spinner"></span>
                Comparing...
              </>
            ) : (
              <>
                ↻ Compare Documents
              </>
            )}

          </button>

        </div>


        <div className="comparison-supported">
          Supported formats: PDF, JPG, JPEG, PNG, WEBP
        </div>


        {error && (
          <div className="alert alert-danger mt-4 mb-0">
            {error}
          </div>
        )}

      </div>


      {/* =====================================================
          RESULT
          ===================================================== */}

      {result && (

        <div className="comparison-results">


          {/* =================================================
              COMPLETED CARD
              ================================================= */}

          <div className="comparison-completed-card">

            <div className="completed-left">

              <div className="completed-check">
                ✓
              </div>

              <div>

                <h3>
                  Comparison Completed
                </h3>

                <p>
                  We have analyzed both documents and
                  found the key changes.
                </p>

              </div>

            </div>


            <div className="completed-similarity">

              <span>
                Document Similarity
              </span>

              <strong>
                {result.similarity_percent}%
              </strong>

            </div>

          </div>


          {/* =================================================
              WHAT CHANGED
              ================================================= */}

          <div className="what-changed-container">

            <div className="what-changed-heading">

              <h2>
                What Changed?
              </h2>

              <div className="heading-line"></div>

              <p>
                {result.insights?.length || 0} important{" "}
                {(result.insights?.length || 0) === 1
                  ? "change"
                  : "changes"}{" "}
                found between the two documents.
              </p>

            </div>


            {/* CHANGE CARDS */}

            {result.insights &&
            result.insights.length > 0 ? (

              <div className="comparison-insights">

                {result.insights.map(
                  (item, index) => {

                    const isAdded =
                      item.type === "added";

                    const isRemoved =
                      item.type === "removed";

                    return (

                      <div
                        className={`comparison-insight-card ${
                          isAdded
                            ? "insight-added"
                            : isRemoved
                            ? "insight-removed"
                            : index % 2 === 0
                            ? "insight-changed-red"
                            : "insight-changed-yellow"
                        }`}
                        key={index}
                      >

                        {/* ICON */}

                        <div className="insight-icon">

                          {isAdded
                            ? "▧"
                            : isRemoved
                            ? "−"
                            : index % 2 === 0
                            ? "↗"
                            : "◷"}

                        </div>


                        {/* CONTENT */}

                        <div className="insight-content">

                          <div className="insight-title-row">

                            <h3>
                              {index + 1}.{" "}
                              {item.title}
                            </h3>

                            <span className="insight-status">
                              {isAdded
                                ? "Added"
                                : isRemoved
                                ? "Removed"
                                : "Changed"}
                            </span>

                          </div>


                          <p className="insight-explanation">
                            {item.explanation}
                          </p>


                          {/* CHANGED */}

                          {!isAdded &&
                          !isRemoved &&
                          (item.previous_value ||
                            item.updated_value) && (

                            <div className="insight-values">

                              <div className="insight-value previous-value">

                                <span>
                                  Previous Document
                                </span>

                                <strong>
                                  {item.previous_value ||
                                    "—"}
                                </strong>

                              </div>


                              <div className="insight-arrow">
                                →
                              </div>


                              <div className="insight-value updated-value">

                                <span>
                                  Updated Document
                                </span>

                                <strong>
                                  {item.updated_value ||
                                    "—"}
                                </strong>

                              </div>

                            </div>

                          )}


                          {/* ADDED */}

                          {isAdded &&
                          item.updated_value && (

                            <div className="insight-single-value added-value">

                              <span>
                                Added in Updated Document
                              </span>

                              <strong>
                                {item.updated_value}
                              </strong>

                            </div>

                          )}


                          {/* REMOVED */}

                          {isRemoved &&
                          item.previous_value && (

                            <div className="insight-single-value removed-value">

                              <span>
                                Removed from Updated Document
                              </span>

                              <strong>
                                {item.previous_value}
                              </strong>

                            </div>

                          )}

                        </div>

                      </div>

                    );
                  }
                )}

              </div>

            ) : (

              <div className="comparison-no-changes">

                <div>
                  ✓
                </div>

                <h3>
                  No important changes detected
                </h3>

                <p>
                  The two documents are substantially
                  the same.
                </p>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default Comparison;