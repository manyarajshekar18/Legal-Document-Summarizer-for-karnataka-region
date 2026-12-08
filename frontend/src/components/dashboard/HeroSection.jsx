import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function HeroSection() {
  const { t } = useLanguage();

  return (
    <div className="card border-0 shadow rounded-4 p-5 mb-5">
      <div className="row align-items-center">

        {/* Left Content */}
        <div className="col-lg-7">

          <span className="badge bg-light text-danger border px-3 py-2 mb-3">
            {t("aiPoweredLegalAnalysis")}
          </span>

          <h1
            className="fw-bold mb-4"
            style={{
              fontSize: "3rem",
              lineHeight: "1.2",
            }}
          >
            {t("welcomeTo")}
            <br />

            <span style={{ color: "#841013" }}>
              {t("legalDocumentSimplifier")}
            </span>
          </h1>

          <p
            className="text-muted fs-5 mb-4"
            style={{ lineHeight: "1.8" }}
          >
            {t("dashboardHeroDescription")}
          </p>

          <div className="d-flex gap-3">

            <Link
              to="/dashboard/upload"
              className="btn btn-danger btn-lg px-5"
            >
              {t("uploadFirstDocument")} →
            </Link>

          </div>

          <div className="mt-4 text-muted">
            <strong>{t("supported")}:</strong> PDF, JPG, JPEG, PNG, WEBP
            &nbsp; | &nbsp;
            <strong>{t("maximumSize")}:</strong> 20 MB
          </div>

        </div>

        {/* Right Content */}
        <div className="col-lg-5">

          <div
            className="card border-0 shadow rounded-4 p-5 text-center"
            style={{
              minHeight: "360px",
              background:
                "linear-gradient(135deg,#fff,#f8f9fa)",
            }}
          >

            <div style={{ fontSize: "80px" }}>
              ⚖️
            </div>

            <h3
              className="fw-bold mt-4"
              style={{ color: "#841013" }}
            >
              {t("aiLegalAnalysis")}
            </h3>

            <p className="text-muted mt-3">
              {t("aiLegalAnalysisDescription")}
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default HeroSection;