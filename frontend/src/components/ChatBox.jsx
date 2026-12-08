import { useState } from "react";
import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";

function ChatBox() {
  const [question, setQuestion] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { language, t } = useLanguage();

  const askQuestion = async () => {
    if (!question.trim()) return setError(t("enterQuestion"));

    setLoading(true);
    setData(null);
    setError("");

    try {
      const r = await API.post("/ask", {
        question: question.trim(),
        language: language === "kn" ? "Kannada" : "English",
      });

      setData(r.data);
    } catch (e) {
      setError(
        e.response?.data?.detail || t("failedToGetAnswer")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0 rounded-4 mt-4">

      <div className="card-header bg-white border-0 pt-4 px-4">
        <h3 className="mb-2">
          🤖 {t("aiLegalAssistant")}
        </h3>

        <p className="text-muted mb-0">
          {t("askDocumentQuestions")}
        </p>
      </div>

      <div className="card-body px-4 pb-4">

        <textarea
          className="form-control"
          rows="4"
          placeholder={t("askDocumentPlaceholder")}
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            setError("");
          }}
        />

        <button
          className="btn btn-primary mt-3"
          onClick={askQuestion}
          disabled={loading}
        >
          {loading ? t("thinking") : t("askAI")}
        </button>

        {error && (
          <div className="alert alert-danger mt-3">
            ❌ {error}
          </div>
        )}

        {data && (
          <div
            className="mt-4 p-4 rounded-4"
            style={{
              border: "1px solid #e9ecef",
              background: "#fafafa",
            }}
          >
            <h5>{t("answer")}</h5>

            <hr />

            <p
              style={{
                whiteSpace: "pre-wrap",
                lineHeight: 1.8,
              }}
            >
              {data.answer}
            </p>

            {data.citations?.length > 0 && (
              <div className="mt-4">
                <h6>Supporting citations</h6>

                {data.citations.map((c) => (
                  <div
                    className="small border rounded-3 p-2 mb-2"
                    key={c.source}
                  >
                    <strong>[Source {c.source}]</strong>{" "}
                    {c.document} · Page{" "}
                    {c.page_start || "-"}
                    {c.page_end &&
                    c.page_end !== c.page_start
                      ? `–${c.page_end}`
                      : ""}{" "}
                    · {c.section}
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default ChatBox;