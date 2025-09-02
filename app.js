function checkPassword() {
  const password = document.getElementById("password").value;
  if (password === "16") {
    document.getElementById("login").style.display = "none";
    document.getElementById("message").style.display = "block";
  } else {
    alert("Contraseña incorrecta 💔");
  }
}
