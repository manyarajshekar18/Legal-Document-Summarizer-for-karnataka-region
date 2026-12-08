import UploadDocument from "../components/UploadDocument";
import { useLanguage } from "../context/LanguageContext";

function Upload() {
  const { t } = useLanguage();

  return (
    <div className="upload-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="page-header">

        <h2>
          {t("uploadLegalDocument")}
        </h2>

        <p>
          Upload a legal PDF or image to analyze,
          summarize and simplify the document.
        </p>

      </div>


      {/* =====================================================
          UPLOAD CARD
          ===================================================== */}

      <div className="upload-card">

        <UploadDocument />

      </div>

    </div>
  );
}

export default Upload;