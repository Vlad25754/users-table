const BASE_URL = "https://dummyjson.com";

async function fetchJson(url, { signal } = {}) {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const details = text ? ` ${text}` : "";
    throw new Error(`HTTP ${res.status} ${res.statusText}.${details}`.trim());
  }
  return res.json();
}

function buildUsersUrl({ limit, skip, sortBy, order }) {
  const params = new URLSearchParams();
  params.set("limit", String(limit));
  params.set("skip", String(skip));
  if (sortBy && order) {
    params.set("sortBy", sortBy);
    params.set("order", order);
  }
  return `${BASE_URL}/users?${params.toString()}`;
}

export async function fetchUsersSorted({ sortBy, order, signal } = {}) {
  const chunk = 100; 
  let skip = 0;
  let total = Infinity;
  const all = [];

  while (skip < total) {
    if (signal?.aborted) {
      const err = new Error("Aborted");
      err.name = "AbortError";
      throw err;
    }

    const url = buildUsersUrl({ limit: chunk, skip, sortBy, order });
    const data = await fetchJson(url, { signal });

    const users = Array.isArray(data?.users) ? data.users : [];
    const pageTotal = Number.isFinite(Number(data?.total)) ? Number(data.total) : users.length;

    total = pageTotal;
    all.push(...users);

    if (users.length === 0) break;

    skip += users.length;
  }

  return all;
}

export async function fetchUserById(id, { signal } = {}) {
  const url = `${BASE_URL}/users/${encodeURIComponent(String(id))}`;
  return fetchJson(url, { signal });
}