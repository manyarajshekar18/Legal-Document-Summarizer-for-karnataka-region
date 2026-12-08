import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function UploadCTA() {
  const { t } = useLanguage();

  return (
    <div
      className="card border-0 shadow rounded-4 p-5 text-center mb-5 upload-cta"
      style={{
        background: "linear-gradient(135deg, #841013, #a5151a)",
      }}
    >

      {/* ================================
          HEADING
      ================================= */}
      <h2
        className="fw-bold mb-3 upload-cta-title"
        style={{
          color: "#ffffff",
        }}
      >
        {t("readyToAnalyze")}
      </h2>


      {/* ================================
          DESCRIPTION
      ================================= */}
      <p
        className="mb-4 upload-cta-description"
        style={{
          fontSize: "18px",
          color: "#ffffff",
        }}
      >
        {t("uploadCTADescription")}
      </p>


      {/* ================================
          UPLOAD BUTTON
      ================================= */}
      <div>
        <Link
          to="/dashboard/upload"
          className="btn btn-lg px-5 upload-cta-button"
          style={{
            color: "#ffffff",
            backgroundColor: "rgba(120, 0, 0, 0.35)",
            border: "1px solid rgba(255, 255, 255, 0.35)",
          }}
        >
          {t("uploadDocument")} →
        </Link>
      </div>

    </div>
  );
}

export default UploadCTA;