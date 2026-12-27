// fetch con el token del usuario activo. Si el backend lo rechaza (401),
// borra la sesión y vuelve al login.
export async function apiFetch(url, options = {}) {
  const username = localStorage.getItem("activeUser");
  const token = username && localStorage.getItem(`token_${username}`);

  const res = await fetch(url, {
    ...options,
    headers: { ...options.headers, ...(token && { Authorization: `Bearer ${token}` }) },
  });

  if (res.status === 401) {
    if (username) localStorage.removeItem(`token_${username}`);
    localStorage.removeItem("token");
    localStorage.removeItem("activeUser");
    window.location.assign("/login");
  }
  return res;
}
