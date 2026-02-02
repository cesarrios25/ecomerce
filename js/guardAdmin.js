const d = document;

// ---------- Guardamos la lista user del localstorage en usuario.
const usuario = JSON.parse(localStorage.getItem("user"));

// ---------- validamos si usuario existe o no.
if (!usuario || usuario.role !== "admin") {
  window.location.href = "home.html";
}

// ---------- llamamos al id del html y mostramos a usuario logueado.
d.getElementById("userName").textContent = usuario.name;

// ---------- llamamos al boton, le asignamos el evento y removemos el usuario del localstorage.
d.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});