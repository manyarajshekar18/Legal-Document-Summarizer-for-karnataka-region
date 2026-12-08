import { useState } from "react";
import API from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function GovernmentExplainer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ---------------------------------------------------------
  // Clean Gemini Markdown / escaped Markdown
  // ---------------------------------------------------------
  const cleanMarkdown = (text) => {
    if (!text) return "";

    return String(text)
      // Remove escaped markdown characters
      .replace(/\\#/g, "#")
      .replace(/\\\*/g, "*")
      .replace(/\\_/g, "_")
      .replace(/\\`/g, "`")

      // Remove unnecessary markdown code fences
      .replace(/^```markdown\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")

      // Convert excessive blank lines
      .replace(/\n{3,}/g, "\n\n")

      .trim();
  };

  // ---------------------------------------------------------
  // Convert backend JSON response safely
  // ---------------------------------------------------------
  const parseGuideResponse = (responseData) => {
    let guide = responseData?.answer;

    // Backend already returned object
    if (guide && typeof guide === "object") {
      return guide;
    }

    // Backend returned JSON as string
    if (typeof guide === "string") {
      let cleaned = guide.trim();

      cleaned = cleaned
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      try {
        return JSON.parse(cleaned);
      } catch (error) {
        console.warn("JSON parsing failed. Showing plain response.");

        return {
          about: cleaned,
        };
      }
    }

    // Fallback
    return responseData;
  };

  // ---------------------------------------------------------
  // Generate Action Guide
  // ---------------------------------------------------------
  const explainDocument = async () => {
    if (!file) {
      setError("Please select a government document.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await API.post(
        "/government/explain",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Government Explainer Response:", response.data);

      const parsedGuide = parseGuideResponse(response.data);

      setResult(parsedGuide);
    } catch (error) {
      console.error("Government Explainer Error:", error);

      setError(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Failed to generate the action guide."
      );
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------
  // Render formatted Markdown
  // ---------------------------------------------------------
  const renderMarkdown = (content) => {
    if (!content) return null;

    const cleanedContent = cleanMarkdown(content);

    return (
      <div className="action-guide-markdown">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h3 className="guide-heading">{children}</h3>
            ),

            h2: ({ children }) => (
              <h3 className="guide-heading">{children}</h3>
            ),

            h3: ({ children }) => (
              <h4 className="guide-subheading">{children}</h4>
            ),

            p: ({ children }) => (
              <p className="guide-paragraph">{children}</p>
            ),

            ul: ({ children }) => (
              <ul className="guide-list">{children}</ul>
            ),

            ol: ({ children }) => (
              <ol className="guide-list">{children}</ol>
            ),

            li: ({ children }) => (
              <li className="guide-list-item">{children}</li>
            ),

            strong: ({ children }) => (
              <strong className="guide-bold">{children}</strong>
            ),
          }}
        >
          {cleanedContent}
        </ReactMarkdown>
      </div>
    );
  };

  // ---------------------------------------------------------
  // Get explanation from either backend field
  // ---------------------------------------------------------
  const explanation =
    result?.explanation ||
    result?.about ||
    result?.summary ||
    "";

  return (
    <div className="action-guide-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="page-header">
        <div>
          <h2>Action Guide</h2>

          <p>
            Understand government documents and know exactly
            what action you need to take.
          </p>
        </div>
      </div>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <div className="action-guide-intro">
        <div className="action-guide-intro-icon">
          📋
        </div>

        <div>
          <h4>
            What does this document require from you?
          </h4>

          <p>
            Upload a government document to get a simple
            explanation, required actions, important dates,
            documents needed, and other instructions.
          </p>
        </div>
      </div>

      {/* =====================================================
          UPLOAD CARD
      ===================================================== */}

      <div className="action-guide-upload-card">

        <div className="action-guide-section-title">
          <span>01</span>

          <div>
            <h4>Upload Government Document</h4>

            <p>
              Upload a government notice, order, circular,
              certificate, or other official document.
            </p>
          </div>
        </div>

        {/* FILE UPLOAD */}

        <label className="action-guide-upload-box">

          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={(e) => {
              const selectedFile =
                e.target.files?.[0] || null;

              setFile(selectedFile);
              setError("");
              setResult(null);
            }}
          />

          <div className="action-guide-upload-icon">
            📄
          </div>

          <h5>
            {file
              ? file.name
              : "Choose a government document"}
          </h5>

          <p>
            PDF, JPG, JPEG, PNG or WEBP
          </p>

        </label>

        {/* ERROR */}

        {error && (
          <div className="alert alert-danger mt-3 mb-0">
            ❌ {error}
          </div>
        )}

        {/* GENERATE BUTTON */}

        <button
          className="action-guide-button"
          onClick={explainDocument}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="action-guide-spinner"></span>
              Preparing Action Guide...
            </>
          ) : (
            <>
              🧭 Generate Action Guide
            </>
          )}
        </button>

      </div>

      {/* =====================================================
          RESULTS
      ===================================================== */}

      {result && (
        <div className="action-guide-results">

          {/* =================================================
              DOCUMENT INFORMATION
          ================================================= */}

          {result.document_information && (
            <div className="action-guide-card">

              <div className="action-guide-card-title">
                <span>01</span>

                <div>
                  <h4>Document Information</h4>

                  <p>
                    Basic details identified from the document.
                  </p>
                </div>
              </div>

              <div className="action-guide-info-grid">

                {Object.entries(
                  result.document_information
                ).map(([key, value]) => (
                  <div
                    className="action-guide-info-item"
                    key={key}
                  >
                    <span>
                      {key
                        .replace(/_/g, " ")
                        .replace(
                          /\b\w/g,
                          (char) =>
                            char.toUpperCase()
                        )}
                    </span>

                    <strong>
                      {value || "Not specified"}
                    </strong>
                  </div>
                ))}

              </div>
            </div>
          )}

          {/* =================================================
              WHAT IS THIS DOCUMENT ABOUT?
          ================================================= */}

          {explanation && (
            <div className="action-guide-card">

              <div className="action-guide-card-title">
                <span>02</span>

                <div>
                  <h4>
                    What is this document about?
                  </h4>

                  <p>
                    A simple explanation of the document.
                  </p>
                </div>
              </div>

              <div className="action-guide-content">
                {renderMarkdown(explanation)}
              </div>

            </div>
          )}

          {/* =================================================
              REQUIRED ACTION
          ================================================= */}

          {result.action && (
            <div className="action-guide-card action-main-card">

              <div className="action-guide-card-title">
                <span>03</span>

                <div>
                  <h4>
                    What do you need to do?
                  </h4>

                  <p>
                    Follow these actions based on the document.
                  </p>
                </div>
              </div>

              <div className="action-guide-action-box">

                <div>
                  <span className="action-label">
                    REQUIRED ACTION
                  </span>

                  <p>
                    {result.action}
                  </p>
                </div>

              </div>

              {/* REQUIRED DOCUMENTS */}

              {result.required_documents && (
                <div className="action-guide-detail">

                  <h5>
                    📎 Documents You May Need
                  </h5>

                  <p>
                    {result.required_documents}
                  </p>

                </div>
              )}

              {/* SUBMIT TO */}

              {result.submit_to && (
                <div className="action-guide-detail">

                  <h5>
                    🏢 Where to Submit
                  </h5>

                  <p>
                    {result.submit_to}
                  </p>

                </div>
              )}

              {/* DEADLINE */}

              {result.deadline && (
                <div className="action-guide-detail">

                  <h5>
                    ⏰ Deadline
                  </h5>

                  <p>
                    {result.deadline}
                  </p>

                </div>
              )}

            </div>
          )}

          {/* =================================================
              IMPORTANT DATES
          ================================================= */}

          {result.important_dates && (
            <div className="action-guide-card">

              <div className="action-guide-card-title">
                <span>04</span>

                <div>
                  <h4>Important Dates</h4>

                  <p>
                    Dates you should not miss.
                  </p>
                </div>
              </div>

              <div className="action-guide-content">
                {renderMarkdown(
                  result.important_dates
                )}
              </div>

            </div>
          )}

          {/* =================================================
              WHO IS AFFECTED
          ================================================= */}

          {result.who_is_affected && (
            <div className="action-guide-card">

              <div className="action-guide-card-title">
                <span>05</span>

                <div>
                  <h4>
                    Who is affected?
                  </h4>

                  <p>
                    People or groups covered by this document.
                  </p>
                </div>
              </div>

              <div className="action-guide-content">
                {renderMarkdown(
                  result.who_is_affected
                )}
              </div>

            </div>
          )}

          {/* =================================================
              IMPORTANT INSTRUCTIONS
          ================================================= */}

          {result.instructions && (
            <div className="action-guide-card">

              <div className="action-guide-card-title">
                <span>06</span>

                <div>
                  <h4>
                    Important Instructions
                  </h4>

                  <p>
                    Additional points you should be aware of.
                  </p>
                </div>
              </div>

              <div className="action-guide-content">
                {renderMarkdown(
                  result.instructions
                )}
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default GovernmentExplainer;