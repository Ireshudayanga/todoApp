export const isAuthed  = () => localStorage.getItem("validUser") === "true";
export const setAuthed = (email) => {
  localStorage.setItem("validUser", "true");
  if (email) localStorage.setItem("email", email);
};
export const clearAuth = () => {
  localStorage.removeItem("validUser");
  localStorage.removeItem("email");
};
export const getEmail  = () => localStorage.getItem("email") || "";
