export const getLmsStudentApiBase = () => {
  if (process.env.NEXT_PUBLIC_LMS_API_URL) {
    const base = process.env.NEXT_PUBLIC_LMS_API_URL.replace(/\/+$/, "");
    return base.endsWith("/student") ? base : `${base}/student`;
  }
  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;
    if (hostname.endsWith("pahaldesign.com") || origin.includes("pahaldesign.com")) {
      return "https://apibc.pahaldesign.com/api/student";
    }
  }
  return "http://localhost:5001/api/student";
};

export const getStudentPortalBase = () => {
  if (process.env.NEXT_PUBLIC_STUDENT_PORTAL_URL) {
    return process.env.NEXT_PUBLIC_STUDENT_PORTAL_URL.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;
    if (hostname.endsWith("pahaldesign.com") || origin.includes("pahaldesign.com")) {
      return "https://student.pahaldesign.com";
    }
  }
  return "http://localhost:5174";
};

async function apiRequest(path, options = {}) {
  const base = getLmsStudentApiBase();
  const res = await fetch(`${base}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const fetchStudentMe = () => apiRequest("/auth/me", { method: "GET" });

export const registerStudent = (payload) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginStudent = (payload) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const logoutStudent = () =>
  apiRequest("/auth/logout", {
    method: "POST",
  });

export const fetchPublicTestCatalog = () =>
  apiRequest("/tests/public/catalog", { method: "GET" });

export const selectTestAndAutoAdmit = (testId) =>
  apiRequest(`/tests/${encodeURIComponent(testId)}/select`, {
    method: "POST",
  });

export const redirectToStudentPortal = (paperId = null) => {
  if (typeof window === "undefined") return;
  const portalBase = getStudentPortalBase();
  if (paperId) {
    window.location.href = `${portalBase}/tests?view=details&testId=${encodeURIComponent(paperId)}`;
  } else {
    window.location.href = `${portalBase}/dashboard`;
  }
};
