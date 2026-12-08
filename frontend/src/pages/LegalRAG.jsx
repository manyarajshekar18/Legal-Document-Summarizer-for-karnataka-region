import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";

function LegalRAG() {
  const { language } = useLanguage();

  const [question, setQuestion] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================================================
  // DECODE HTML ENTITIES
  // ============================================================

  const decodeHtmlEntities = (value) => {
    if (value === null || value === undefined) {
      return "";
    }

    const textarea = document.createElement("textarea");
    textarea.innerHTML = String(value);

    return textarea.value;
  };

  // ============================================================
  // LEGAL RESEARCH
  // ============================================================

  const askLegalResearch = async () => {
    if (!question.trim()) {
      setError("Please enter a legal question.");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const response = await API.post(
        "/legal-research/ask",
        {
          question: question.trim(),
          language:
            language === "kn"
              ? "Kannada"
              : "English",
        }
      );

      if (response.data.status !== "success") {
        throw new Error(
          response.data.message ||
            "Unable to complete legal research."
        );
      }

      setData(response.data);
    } catch (error) {
      console.error(
        "LEGAL RESEARCH ERROR:",
        error
      );

      setError(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Unable to complete legal research."
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // CTRL + ENTER SEARCH
  // ============================================================

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      (event.ctrlKey || event.metaKey)
    ) {
      event.preventDefault();
      askLegalResearch();
    }
  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="legal-research-page">

      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="legal-research-header">
        <div>
          <div className="legal-research-eyebrow">
            LEGAL RESEARCH
          </div>

          <h2>Legal Research</h2>

          <p>
            Search the LegalEase legal knowledge base
            for Acts, Rules, Sections and government
            notifications.
          </p>
        </div>
      </div>

      {/* ======================================================
          SEARCH CARD
      ====================================================== */}

      <div className="legal-research-search-card">

        <div className="legal-research-search-title">

          <div className="research-icon">
            ⚖️
          </div>

          <div>
            <h4>Ask a Legal Question</h4>

            <p>
              Ask about Karnataka or Indian laws,
              rules, sections and government
              notifications.
            </p>
          </div>

        </div>

        <textarea
          className="legal-research-textarea"
          rows="5"
          value={question}
          onChange={(event) => {
            setQuestion(event.target.value);
            setError("");
          }}
          onKeyDown={handleKeyDown}
          placeholder="Example: What are the rules for terminating a rental agreement in Karnataka?"
        />

        <div className="legal-research-search-footer">

          <small>
            Press <strong>Ctrl + Enter</strong> to search
          </small>

          <button
            type="button"
            className="legal-research-button"
            onClick={askLegalResearch}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="legal-research-spinner"></span>
                Researching...
              </>
            ) : (
              <>
                🔎 Search Legal Sources
              </>
            )}
          </button>

        </div>

        {error && (
          <div className="legal-research-error">
            ❌ {error}
          </div>
        )}

      </div>

      {/* ======================================================
          EMPTY STATE
      ====================================================== */}

      {!data && !loading && !error && (
        <div className="legal-research-empty">

          <div className="legal-research-empty-icon">
            📚
          </div>

          <h4>
            Search Karnataka Legal Sources
          </h4>

          <p>
            Ask a legal question to retrieve
            relevant Acts, Rules, Sections,
            notifications and other authoritative
            legal sources.
          </p>

        </div>
      )}

      {/* ======================================================
          LOADING
      ====================================================== */}

      {loading && (
        <div className="legal-research-loading">

          <div className="legal-research-spinner large"></div>

          <h4>
            Researching legal sources...
          </h4>

          <p>
            Searching the legal knowledge base
            and preparing a source-grounded answer.
          </p>

        </div>
      )}

      {/* ======================================================
          RESULT
      ====================================================== */}

      {data && !loading && (
        <div className="legal-research-result">

          {/* ==================================================
              ANSWER
          ================================================== */}

          <div className="legal-research-answer-card">

            <div className="result-heading">

              <div>
                <span>ANSWER</span>

                <h3>
                  Legal Explanation
                </h3>
              </div>

            </div>

            <div className="legal-research-question">
              <strong>Your question</strong>

              <p>
                {question}
              </p>
            </div>

            <div className="legal-research-answer markdown-content">

              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
              >
                {decodeHtmlEntities(
                  data.answer || ""
                )}
              </ReactMarkdown>

            </div>

          </div>

          {/* ==================================================
              SOURCES
          ================================================== */}

          <div className="legal-research-sources-card">

            <div className="result-heading">

              <div>
                <span>REFERENCES</span>

                <h3>
                  Sources
                </h3>
              </div>

            </div>

            {data.sources &&
            data.sources.length > 0 ? (
              <div className="legal-source-list">

                {data.sources.map(
                  (source, index) => {

                    const actName =
                      decodeHtmlEntities(
                        source.act_name ||
                          source.source_document ||
                          "Legal Source"
                      );

                    const legalType =
                      decodeHtmlEntities(
                        source.legal_type
                      );

                    const section =
                      decodeHtmlEntities(
                        source.section
                      );

                    const rule =
                      decodeHtmlEntities(
                        source.rule
                      );

                    const notificationName =
                      decodeHtmlEntities(
                        source.notification_name
                      );

                    const notificationNumber =
                      decodeHtmlEntities(
                        source.notification_number
                      );

                    const issuingAuthority =
                      decodeHtmlEntities(
                        source.issuing_authority
                      );

                    const date =
                      decodeHtmlEntities(
                        source.date
                      );

                    const effectiveDate =
                      decodeHtmlEntities(
                        source.effective_date
                      );

                    const jurisdiction =
                      decodeHtmlEntities(
                        source.jurisdiction
                      );

                    const sourceDocument =
                      decodeHtmlEntities(
                        source.source_document
                      );

                    const sourceType =
                      decodeHtmlEntities(
                        source.source_type
                      );

                    return (
                      <div
                        className="legal-source-card"
                        key={`source-${index}`}
                      >

                        {/* SOURCE NUMBER */}

                        <div className="legal-source-number">
                          {index + 1}
                        </div>

                        {/* SOURCE CONTENT */}

                        <div className="legal-source-content">

                          <div className="legal-source-header">

                            <div>
                              <h5>
                                {actName}
                              </h5>

                              {legalType && (
                                <span className="legal-source-type">
                                  {legalType}
                                </span>
                              )}
                            </div>

                          </div>

                          <div className="legal-source-details">

                            {/* SECTION */}

                            {section && (
                              <div className="legal-source-row">
                                <strong>
                                  Section
                                </strong>

                                <span>
                                  {section}
                                </span>
                              </div>
                            )}

                            {/* RULE */}

                            {rule && (
                              <div className="legal-source-row">
                                <strong>
                                  Rule
                                </strong>

                                <span>
                                  {rule}
                                </span>
                              </div>
                            )}

                            {/* NOTIFICATION */}

                            {notificationName && (
                              <div className="legal-source-row">
                                <strong>
                                  Notification
                                </strong>

                                <span>
                                  {notificationName}
                                </span>
                              </div>
                            )}

                            {/* NOTIFICATION NUMBER */}

                            {notificationNumber && (
                              <div className="legal-source-row">
                                <strong>
                                  Notification No.
                                </strong>

                                <span>
                                  {notificationNumber}
                                </span>
                              </div>
                            )}

                            {/* AUTHORITY */}

                            {issuingAuthority && (
                              <div className="legal-source-row">
                                <strong>
                                  Issuing Authority
                                </strong>

                                <span>
                                  {issuingAuthority}
                                </span>
                              </div>
                            )}

                            {/* DATE */}

                            {date && (
                              <div className="legal-source-row">
                                <strong>
                                  Date
                                </strong>

                                <span>
                                  {date}
                                </span>
                              </div>
                            )}

                            {/* EFFECTIVE DATE */}

                            {effectiveDate && (
                              <div className="legal-source-row">
                                <strong>
                                  Effective Date
                                </strong>

                                <span>
                                  {effectiveDate}
                                </span>
                              </div>
                            )}

                            {/* JURISDICTION */}

                            {jurisdiction && (
                              <div className="legal-source-row">
                                <strong>
                                  Jurisdiction
                                </strong>

                                <span>
                                  {jurisdiction}
                                </span>
                              </div>
                            )}

                            {/* SOURCE DOCUMENT */}

                            {sourceDocument && (
                              <div className="legal-source-row">
                                <strong>
                                  Source Document
                                </strong>

                                <span className="source-document-name">
                                  {sourceDocument}
                                </span>
                              </div>
                            )}

                            {/* SOURCE TYPE */}

                            {sourceType && (
                              <div className="legal-source-row">
                                <strong>
                                  Source Type
                                </strong>

                                <span>
                                  {sourceType}
                                </span>
                              </div>
                            )}

                            {/* PAGE */}

                            {(source.page_start ||
                              source.page_end) && (
                              <div className="legal-source-row">
                                <strong>
                                  Page
                                </strong>

                                <span>
                                  {source.page_start ||
                                    "-"}

                                  {source.page_end &&
                                  source.page_end !==
                                    source.page_start
                                    ? `–${source.page_end}`
                                    : ""}
                                </span>
                              </div>
                            )}

                            {/* OFFICIAL SOURCE */}

                            {source.source_url && (
                              <div className="legal-source-row">
                                <strong>
                                  Source
                                </strong>

                                <a
                                  href={
                                    source.source_url
                                  }
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  View official source ↗
                                </a>
                              </div>
                            )}

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>
            ) : (
              <div className="legal-research-no-sources">

                <p>
                  I could not find sufficient information
                  in the available legal sources.
                </p>

              </div>
            )}

          </div>

          {/* ==================================================
              DISCLAIMER
          ================================================== */}

          <div className="legal-research-disclaimer">

            <div className="disclaimer-icon">
              ⚠️
            </div>

            <div>
              <strong>
                Disclaimer
              </strong>

              <p>
                This information is for educational
                and informational purposes only and
                should not be considered legal advice.
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default LegalRAG;