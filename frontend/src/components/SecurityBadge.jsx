function SecurityBadge() {
  return (
    <div
      className="security-badge"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 18px",
        marginTop: "24px",
        borderRadius: "12px",
        background: "#fff8f8",
        border: "1px solid #ead0d0",
      }}
    >
      <div
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          background: "#841013",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "20px",
          flexShrink: 0,
        }}
      >
        🔐
      </div>

      <div>
        <div
          style={{
            fontWeight: "700",
            color: "#841013",
            fontSize: "18px",
          }}
        >
         Your Documents Are Completely Encrypted 
        </div>

        <div
          style={{
            fontSize: "18px",
            color:"black",
            marginTop: "2px",
          }}
        >
          Your document content is protected using secure encryption.
        </div>
      </div>
    </div>
  );
}

export default SecurityBadge;