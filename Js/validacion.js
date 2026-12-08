document.getElementById("formContacto").addEventListener("submit", function (e) {
  e.preventDefault();
  const campos = ["nombre", "correo", "asunto", "mensaje"];
  const error = document.getElementById("error");
  for (const id of campos) {
    if (document.getElementById(id).value.trim() === "") {
      error.textContent = "El campo " + id + " es obligatorio.";
      return;
    }
  }
  const correo = document.getElementById("correo").value;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    error.textContent = "Correo electrónico no válido.";
    return;
  }
  error.textContent = "";
  alert("¡Mensaje enviado correctamente!");
  this.reset();
});