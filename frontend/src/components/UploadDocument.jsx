import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAnalysis } from "../context/AnalysisContext";
import { useLanguage } from "../context/LanguageContext";

function UploadDocument() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const { setAnalysis, setFileName } = useAnalysis();
  const { language, t } = useLanguage();

  // =========================================================
  // Supported file types
  // =========================================================

  const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ];

  const allowedExtensions = [
    ".pdf",
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
  ];

  const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

  // =========================================================
  // File selection
  // =========================================================

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    setSuccessMessage("");
    setErrorMessage("");
    setSelectedFile(null);

    if (!file) {
      return;
    }

    // Check file type
    const fileExtension =
      "." + file.name.split(".").pop().toLowerCase();

    if (
      !allowedTypes.includes(file.type) &&
      !allowedExtensions.includes(fileExtension)
    ) {
      setErrorMessage(
        "Unsupported file type. Please upload a PDF or image file (JPG, JPEG, PNG, WEBP)."
      );

      event.target.value = "";
      return;
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage(
        "File size is too large. Please upload a file smaller than 20 MB."
      );

      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  // =========================================================
  // File information
  // =========================================================

  const getFileType = () => {
    if (!selectedFile) return "";

    const extension = selectedFile.name
      .split(".")
      .pop()
      .toLowerCase();

    if (extension === "pdf") {
      return "PDF Document";
    }

    if (extension === "jpg" || extension === "jpeg") {
      return "JPEG Image";
    }

    if (extension === "png") {
      return "PNG Image";
    }

    if (extension === "webp") {
      return "WEBP Image";
    }

    return "Document";
  };

  const getFileIcon = () => {
    if (!selectedFile) return "📄";

    const extension = selectedFile.name
      .split(".")
      .pop()
      .toLowerCase();

    if (extension === "pdf") {
      return "📄";
    }

    return "🖼️";
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // =========================================================
  // Upload document
  // =========================================================

  const handleUpload = async () => {
    if (!selectedFile) {
      setErrorMessage(
        "Please select a PDF or image before continuing."
      );
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const formData = new FormData();

    formData.append("file", selectedFile);

    const outputLanguage =
      language === "kn"
        ? "Kannada"
        : "English";

    formData.append(
      "output_language",
      outputLanguage
    );

    try {
      // IMPORTANT:
      // FastAPI endpoint is /upload
      const response = await API.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // Store analysis result
      setAnalysis(
        response.data.analysis
      );

      // Store uploaded filename
      setFileName(
        selectedFile.name
      );

      setSuccessMessage(
        t("documentAnalyzed")
      );

      // Go to Summary
      // React route is /dashboard/summary
      setTimeout(() => {
        navigate("/dashboard/summary");
      }, 1000);

    } catch (error) {
      console.error(
        "Document upload error:",
        error
      );

      if (
        error.response &&
        error.response.data &&
        error.response.data.detail
      ) {
        setErrorMessage(
          error.response.data.detail
        );
      } else if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setErrorMessage(
          error.response.data.message
        );
      } else {
        setErrorMessage(
          t("analysisFailed")
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="card shadow p-4">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="text-center mb-4">

        <h4 className="mb-2">
          {t("uploadLegalDocument")}
        </h4>

        <p className="text-muted mb-0">
          Upload a legal PDF or image to analyze
          its content using AI.
        </p>

      </div>

      {/* =====================================================
          FILE INPUT
      ===================================================== */}

      <div className="mb-3">

        <label
          htmlFor="legal-document"
          className="form-label fw-semibold"
        >
          Select Legal Document
        </label>

        <input
          id="legal-document"
          type="file"
          className="form-control"
          accept="
            .pdf,
            .jpg,
            .jpeg,
            .png,
            .webp,
            application/pdf,
            image/jpeg,
            image/png,
            image/webp
          "
          onChange={handleFileChange}
          disabled={loading}
        />

        <div className="mt-2">

          <small className="text-muted">

            <strong>
              Supported:
            </strong>{" "}

            PDF, JPG, JPEG, PNG, WEBP

            {" "}•{" "}

            <strong>
              Maximum:
            </strong>{" "}

            20 MB

          </small>

        </div>

      </div>

      {/* =====================================================
          SELECTED FILE
      ===================================================== */}

      {selectedFile && (
        <div
          className="border rounded-3 p-3 mb-3"
          style={{
            background: "#fafafa",
          }}
        >

          <div className="d-flex align-items-center">

            <div
              className="me-3"
              style={{
                fontSize: "30px",
              }}
            >
              {getFileIcon()}
            </div>

            <div className="flex-grow-1">

              <div
                className="fw-semibold"
                style={{
                  wordBreak: "break-word",
                }}
              >
                {selectedFile.name}
              </div>

              <small className="text-muted">
                {getFileType()} •{" "}
                {formatFileSize(
                  selectedFile.size
                )}
              </small>

            </div>

          </div>

        </div>
      )}

      {/* =====================================================
          UPLOAD BUTTON
      ===================================================== */}

      <button
        type="button"
        className="btn w-100 analyze-document-btn"
        onClick={handleUpload}
        disabled={
          loading || !selectedFile
        }
      >

        {loading ? (
          <>
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>

            {t("analyzingDocument")}
          </>
        ) : (
          <>
            🔍 Analyze Document
          </>
        )}

      </button>

      {/* =====================================================
          SUCCESS MESSAGE
      ===================================================== */}

      {successMessage && (
        <div
          className="alert alert-success mt-3 mb-0"
          role="alert"
        >
          ✅ {successMessage}
        </div>
      )}

      {/* =====================================================
          ERROR MESSAGE
      ===================================================== */}

      {errorMessage && (
        <div
          className="alert alert-danger mt-3 mb-0"
          role="alert"
        >
          ❌ {errorMessage}
        </div>
      )}

    </div>
  );
}

export default UploadDocument;