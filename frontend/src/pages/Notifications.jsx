import {
  useEffect,
  useState,
} from "react";

import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";

export default function Notifications() {

  const { t } = useLanguage();

  const [items, setItems] =
    useState([]);

  const [q, setQ] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const load = async () => {

    setLoading(true);

    try {

      const response =
        await API.get(
          "/karnataka/notifications",
          {
            params: {
              query: q,
            },
          }
        );

      setItems(
        response.data.notifications ||
        []
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="phase2-page">

      <div className="page-header">

        <h2>
          {t("karnatakaNotifications")}
        </h2>

        <p>
          {t(
            "notificationsDescription"
          )}
        </p>

      </div>

      <div className="card border-0 shadow-sm rounded-4 p-3 mb-4">

        <div className="input-group">

          <input
            className="form-control"
            value={q}
            onChange={(e) =>
              setQ(e.target.value)
            }
            placeholder={t(
              "searchNotifications"
            )}
          />

          <button
            className="btn btn-primary"
            onClick={load}
            disabled={loading}
          >
            {loading
              ? t("searching")
              : t("search")}
          </button>

        </div>

      </div>

      {items.map((n, i) => (

        <div
          className="card border-0 shadow-sm rounded-4 p-4 mb-3"
          key={i}
        >

          <h5>
            {n.title}
          </h5>

          <div className="text-muted small">
            {n.department} ·{" "}
            {n.date}
          </div>

          <p className="mt-2">
            {n.description}
          </p>

          <a
            href={n.source_url}
            target="_blank"
            rel="noreferrer"
          >
            {t(
              "openOfficialSource"
            )} →
          </a>

        </div>

      ))}

    </div>
  );
}