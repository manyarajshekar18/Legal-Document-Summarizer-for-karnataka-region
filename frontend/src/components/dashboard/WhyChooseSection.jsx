import {
  FaBrain,
  FaGlobe,
  FaLock,
  FaBolt,
  FaCheckCircle,
  FaRobot,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

function WhyChooseSection() {
  const { t } = useLanguage();

  const items = [
    {
      icon: <FaBrain />,
      title: t("whyAIpowered"),
      description: t("whyAIpoweredDesc"),
    },
    {
      icon: <FaGlobe />,
      title: t("whyMultilingual"),
      description: t("whyMultilingualDesc"),
    },
    {
      icon: <FaLock />,
      title: t("whySecure"),
      description: t("whySecureDesc"),
    },
    {
      icon: <FaBolt />,
      title: t("whyFast"),
      description: t("whyFastDesc"),
    },
    {
      icon: <FaCheckCircle />,
      title: t("whyAccurate"),
      description: t("whyAccurateDesc"),
    },
    {
      icon: <FaRobot />,
      title: t("whyInteractive"),
      description: t("whyInteractiveDesc"),
    },
  ];

  return (
    <div className="mb-5">
      <h2 className="fw-bold mb-4">
        {t("whyChooseTitle")}
      </h2>

      <div className="row g-4">
        {items.map((item, index) => (
          <div className="col-lg-4 col-md-6" key={index}>
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: "65px",
                    height: "65px",
                    background: "#f8f9fa",
                    color: "#841013",
                    fontSize: "26px",
                  }}
                >
                  {item.icon}
                </div>

                <h4 className="fw-bold">
                  {item.title}
                </h4>

                <p
                  className="text-muted mt-3 mb-0"
                  style={{
                    lineHeight: "1.8",
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhyChooseSection;