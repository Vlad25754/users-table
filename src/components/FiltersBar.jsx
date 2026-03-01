import React from "react";

export default function FiltersBar({
  filters,
  onChange,
  onReset,
  pageSize,
  onPageSizeChange
}) {
  function setField(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="filters">
      <div className="filtersRow">
        <div className="field">
          <label>Фамилия</label>
          <input
            value={filters.lastName}
            onChange={(e) => setField("lastName", e.target.value)}
            placeholder="Поиск..."
          />
        </div>

        <div className="field">
          <label>Имя</label>
          <input
            value={filters.firstName}
            onChange={(e) => setField("firstName", e.target.value)}
            placeholder="Поиск..."
          />
        </div>

        <div className="field">
          <label>Отчество</label>
          <input
            value={filters.maidenName}
            onChange={(e) => setField("maidenName", e.target.value)}
            placeholder="Поиск..."
          />
        </div>

        <div className="field">
          <label>Возраст от</label>
          <input
            value={filters.ageFrom}
            onChange={(e) => setField("ageFrom", e.target.value)}
            inputMode="numeric"
            placeholder="0"
          />
        </div>

        <div className="field">
          <label>Возраст до</label>
          <input
            value={filters.ageTo}
            onChange={(e) => setField("ageTo", e.target.value)}
            inputMode="numeric"
            placeholder="99"
          />
        </div>

        <div className="field">
          <label>Пол</label>
          <select
            value={filters.gender}
            onChange={(e) => setField("gender", e.target.value)}
          >
            <option value="">Любой</option>
            <option value="male">male</option>
            <option value="female">female</option>
          </select>
        </div>
      </div>

      <div className="filtersRow">
        <div className="field">
          <label>Телефон</label>
          <input
            value={filters.phone}
            onChange={(e) => setField("phone", e.target.value)}
            placeholder="Вхождение..."
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            value={filters.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder="Вхождение..."
          />
        </div>

        <div className="field">
          <label>Страна</label>
          <input
            value={filters.country}
            onChange={(e) => setField("country", e.target.value)}
            placeholder="Вхождение..."
          />
        </div>

        <div className="field">
          <label>Город</label>
          <input
            value={filters.city}
            onChange={(e) => setField("city", e.target.value)}
            placeholder="Вхождение..."
          />
        </div>

        <div className="field">
          <label>Строк на странице</label>
          <select
            value={String(pageSize)}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="30">30</option>
            <option value="50">50</option>
          </select>
        </div>

        <div className="field fieldButtons">
          <button className="btn" onClick={onReset} type="button">
            Сбросить фильтры
          </button>
        </div>
      </div>
    </div>
  );
}