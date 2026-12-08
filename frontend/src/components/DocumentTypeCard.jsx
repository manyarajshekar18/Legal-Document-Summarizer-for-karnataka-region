function DocumentTypeCard({ documentType }) {
  return (
    <div className="card shadow mt-4">
      <div className="card-body text-center">
        <h5 className="mb-3">📄 Document Type</h5>

        <span className="badge bg-primary fs-6 px-4 py-2">
          {documentType}
        </span>
      </div>
    </div>
  );
}

export default DocumentTypeCard;