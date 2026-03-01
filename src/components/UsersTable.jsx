import React, { useEffect, useRef } from "react";

function SortIcon({ state }) {
  if (state === "asc") return <span className="sortIcon" aria-label="По возрастанию">▲</span>;
  if (state === "desc") return <span className="sortIcon" aria-label="По убыванию">▼</span>;
  return <span className="sortIcon muted" aria-hidden="true"> </span>;
}

function ThResizableSortable({ label, colKey, onResizeStart, onToggleSort, sortState, align = "left" }) {
  return (
    <th
      className={`th ${align === "right" ? "right" : ""}`}
      onClick={onToggleSort}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? onToggleSort() : null)}
    >
      <div className="thContent sortable">
        <span className="thLabel">{label}</span>
        <SortIcon state={sortState} />
      </div>

      <div
        className="resizeHandle"
        role="separator"
        aria-label={`Изменение ширины колонки ${label}`}
        onMouseDown={(e) => onResizeStart(e, colKey)}
        onClick={(e) => e.stopPropagation()}
      />
    </th>
  );
}

function ThResizable({ label, colKey, onResizeStart, align = "left" }) {
  return (
    <th className={`th ${align === "right" ? "right" : ""}`}>
      <div className="thContent">
        <span className="thLabel">{label}</span>
      </div>

      <div
        className="resizeHandle"
        role="separator"
        aria-label={`Изменение ширины колонки ${label}`}
        onMouseDown={(e) => onResizeStart(e, colKey)}
      />
    </th>
  );
}

export default function UsersTable({
  users,
  colWidths,
  setColWidths,
  onRowClick,
  sort,
  onToggleSort
}) {
  const dragRef = useRef(null);

  function onResizeStart(e, colKey) {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startWidth = Number(colWidths[colKey] ?? 120);

    dragRef.current = { colKey, startX, startWidth };

    const onMove = (ev) => {
      const d = dragRef.current;
      if (!d) return;
      const delta = ev.clientX - d.startX;
      const next = Math.max(50, d.startWidth + delta);
      setColWidths((prev) => ({ ...prev, [d.colKey]: next }));
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  useEffect(() => {
    return () => {
      dragRef.current = null;
    };
  }, []);

  const sortStateFor = (field) => (sort?.field === field ? sort.order : null);

  return (
    <div className="tableWrap">
      <table className="table">
        <colgroup>
          <col style={{ width: colWidths.lastName }} />
          <col style={{ width: colWidths.firstName }} />
          <col style={{ width: colWidths.maidenName }} />
          <col style={{ width: colWidths.age }} />
          <col style={{ width: colWidths.gender }} />
          <col style={{ width: colWidths.phone }} />
          <col style={{ width: colWidths.email }} />
          <col style={{ width: colWidths.country }} />
          <col style={{ width: colWidths.city }} />
        </colgroup>

        <thead>
          <tr>
            <ThResizableSortable
              label="Фамилия"
              colKey="lastName"
              onResizeStart={onResizeStart}
              onToggleSort={() => onToggleSort("lastName")}
              sortState={sortStateFor("lastName")}
            />
            <ThResizableSortable
              label="Имя"
              colKey="firstName"
              onResizeStart={onResizeStart}
              onToggleSort={() => onToggleSort("firstName")}
              sortState={sortStateFor("firstName")}
            />
            <ThResizableSortable
              label="Отчество"
              colKey="maidenName"
              onResizeStart={onResizeStart}
              onToggleSort={() => onToggleSort("maidenName")}
              sortState={sortStateFor("maidenName")}
            />

            <ThResizableSortable
              label="Возраст"
              colKey="age"
              onResizeStart={onResizeStart}
              onToggleSort={() => onToggleSort("age")}
              sortState={sortStateFor("age")}
              align="right"
            />
            <ThResizableSortable
              label="Пол"
              colKey="gender"
              onResizeStart={onResizeStart}
              onToggleSort={() => onToggleSort("gender")}
              sortState={sortStateFor("gender")}
            />
            <ThResizableSortable
              label="Телефон"
              colKey="phone"
              onResizeStart={onResizeStart}
              onToggleSort={() => onToggleSort("phone")}
              sortState={sortStateFor("phone")}
            />

            <ThResizable label="Email" colKey="email" onResizeStart={onResizeStart} />
            <ThResizable label="Страна" colKey="country" onResizeStart={onResizeStart} />
            <ThResizable label="Город" colKey="city" onResizeStart={onResizeStart} />
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td className="empty" colSpan={9}>
                Нет данных
              </td>
            </tr>
          ) : (
            users.map((u) => {
              const country = u?.address?.country ?? "";
              const city = u?.address?.city ?? "";
              return (
                <tr
                  key={u.id}
                  className="row"
                  onClick={() => onRowClick(u.id)}
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" ? onRowClick(u.id) : null)}
                >
                  <td title={u.lastName || ""}>{u.lastName || "—"}</td>
                  <td title={u.firstName || ""}>{u.firstName || "—"}</td>
                  <td title={u.maidenName || ""}>{u.maidenName || "—"}</td>
                  <td className="right">{u.age ?? "—"}</td>
                  <td>{u.gender || "—"}</td>
                  <td title={u.phone || ""}>{u.phone || "—"}</td>
                  <td title={u.email || ""} className="mono">{u.email || "—"}</td>
                  <td title={country}>{country || "—"}</td>
                  <td title={city}>{city || "—"}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}