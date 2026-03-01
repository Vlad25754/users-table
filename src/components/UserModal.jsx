import React, { useEffect, useRef, useState } from "react";
import { fetchUserById } from "../api/dummyjson.js";

export default function UserModal({ userId, onClose }) {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!userId) return;

    const ac = new AbortController();
    setLoading(true);
    setError("");
    setUser(null);

    fetchUserById(userId, { signal: ac.signal })
      .then((u) => setUser(u))
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(e?.message || "Ошибка запроса");
      })
      .finally(() => setLoading(false));

    return () => ac.abort();
  }, [userId]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!userId) return null;

  const fullName = user
    ? `${user.lastName || ""} ${user.firstName || ""} ${user.maidenName || ""}`.replace(/\s+/g, " ").trim()
    : "";

  const addr = user?.address || {};
  const addressText = [
    addr.address,
    addr.city,
    addr.state,
    addr.postalCode,
    addr.country
  ].filter(Boolean).join(", ");

  return (
    <div className="modalOverlay" onMouseDown={(e) => (e.target === e.currentTarget ? onClose() : null)}>
      <div className="modal" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Карточка пользователя">
        <div className="modalHeader">
          <div className="modalTitle">Пользователь</div>
          <button className="iconBtn" onClick={onClose} type="button" aria-label="Закрыть">
            ✕
          </button>
        </div>

        <div className="modalBody">
          {loading && <div className="muted">Загрузка...</div>}

          {!loading && error && (
            <div className="errorBox">
              <div className="errorTitle">Ошибка</div>
              <div className="errorText">{error}</div>
            </div>
          )}

          {!loading && !error && user && (
            <div className="userCard">
              <div className="userTop">
                <img className="avatar" src={user.image} alt="Аватар" />
                <div className="userMain">
                  <div className="userName">{fullName || "—"}</div>
                  <div className="userMeta">
                    <span>Возраст: {user.age ?? "—"}</span>
                    <span>Рост: {user.height ?? "—"}</span>
                    <span>Вес: {user.weight ?? "—"}</span>
                  </div>
                </div>
              </div>

              <div className="userGrid">
                <div className="kv">
                  <div className="k">Телефон</div>
                  <div className="v">{user.phone || "—"}</div>
                </div>
                <div className="kv">
                  <div className="k">Email</div>
                  <div className="v">{user.email || "—"}</div>
                </div>
                <div className="kv full">
                  <div className="k">Адрес</div>
                  <div className="v">{addressText || "—"}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modalFooter">
          <button className="btn" onClick={onClose} type="button">
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}