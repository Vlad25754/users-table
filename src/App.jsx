import React, { useEffect, useMemo, useState } from "react";
import { fetchUsersSorted } from "./api/dummyjson.js";
import FiltersBar from "./components/FiltersBar.jsx";
import UsersTable from "./components/UsersTable.jsx";
import Pagination from "./components/Pagination.jsx";
import UserModal from "./components/UserModal.jsx";

const initialFilters = {
  lastName: "",
  firstName: "",
  maidenName: "",
  ageFrom: "",
  ageTo: "",
  gender: "",
  phone: "",
  email: "",
  country: "",
  city: ""
};

function norm(s) {
  return String(s || "").trim().toLowerCase();
}


function toIntSafe(s) {
  const t = String(s ?? "").trim();
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export default function App() {
  const [sort, setSort] = useState({ field: null, order: null }); 
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState(initialFilters);
  const [pageSize, setPageSize] = useState(20);
  const [page, setPage] = useState(1);

  const [selectedUserId, setSelectedUserId] = useState(null);

  const [colWidths, setColWidths] = useState({
    lastName: 170,
    firstName: 150,
    maidenName: 160,
    age: 90,
    gender: 110,
    phone: 190,
    email: 260,
    country: 170,
    city: 170
  });

  function toggleSort(field) {
    setPage(1);
    setSort((prev) => {
      if (prev.field !== field) return { field, order: "asc" };
      if (prev.order === "asc") return { field, order: "desc" };
      if (prev.order === "desc") return { field: null, order: null };
      return { field, order: "asc" };
    });
  }

  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    setError("");

    fetchUsersSorted({
      sortBy: sort.field,
      order: sort.order,
      signal: ac.signal
    })
      .then((users) => setAllUsers(users))
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(e?.message || "Ошибка запроса");
        setAllUsers([]);
      })
      .finally(() => setLoading(false));

    return () => ac.abort();
  }, [sort.field, sort.order]);

  const filteredUsers = useMemo(() => {
    const ln = norm(filters.lastName);
    const fn = norm(filters.firstName);
    const mn = norm(filters.maidenName);
    const g = norm(filters.gender);
    const ph = norm(filters.phone);
    const em = norm(filters.email);
    const co = norm(filters.country);
    const ci = norm(filters.city);

    const ageFrom = toIntSafe(filters.ageFrom);
    const ageTo = toIntSafe(filters.ageTo);

    return allUsers.filter((u) => {
      const uLast = norm(u.lastName);
      const uFirst = norm(u.firstName);
      const uMaid = norm(u.maidenName);
      const uGender = norm(u.gender);
      const uPhone = norm(u.phone);
      const uEmail = norm(u.email);
      const uCountry = norm(u?.address?.country);
      const uCity = norm(u?.address?.city);

      if (ln && !uLast.includes(ln)) return false;
      if (fn && !uFirst.includes(fn)) return false;
      if (mn && !uMaid.includes(mn)) return false;

      if (g && uGender !== g) return false;

      if (ph && !uPhone.includes(ph)) return false;
      if (em && !uEmail.includes(em)) return false;
      if (co && !uCountry.includes(co)) return false;
      if (ci && !uCity.includes(ci)) return false;

      if (ageFrom !== null && Number(u.age) < ageFrom) return false;
      if (ageTo !== null && Number(u.age) > ageTo) return false;

      return true;
    });
  }, [allUsers, filters]);

  const totalPages = useMemo(() => {
    const t = Math.ceil(filteredUsers.length / pageSize);
    return t >= 1 ? t : 1;
  }, [filteredUsers.length, pageSize]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageUsers = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, page, pageSize]);

  function resetFilters() {
    setFilters(initialFilters);
    setPage(1);
  }

  function onPageSizeChange(next) {
    setPageSize(next);
    setPage(1);
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div>
            <h1 className="title">Таблица пользователей</h1>
          </div>

          <div className="status">
            <div className="badge">{loading ? "Загрузка..." : `Показано: ${pageUsers.length} / ${filteredUsers.length}`}</div>
          </div>
        </header>

        {error && (
          <div className="errorBanner">
            <div className="errorTitle">Ошибка при загрузке данных</div>
            <div className="errorText">{error}</div>
            <button className="btn" type="button" onClick={() => setSort((s) => ({ ...s }))}>
              Повторить
            </button>
          </div>
        )}

        <FiltersBar
          filters={filters}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
          onReset={resetFilters}
          pageSize={pageSize}
          onPageSizeChange={onPageSizeChange}
        />

        <UsersTable
          users={pageUsers}
          colWidths={colWidths}
          setColWidths={setColWidths}
          onRowClick={(id) => setSelectedUserId(id)}
          sort={sort}
          onToggleSort={toggleSort}
        />

        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

        <UserModal userId={selectedUserId} onClose={() => setSelectedUserId(null)} />
      </div>
    </div>
  );
}