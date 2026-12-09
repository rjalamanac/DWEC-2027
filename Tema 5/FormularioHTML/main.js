const inputPass = document.getElementById("inpPass");
inputPass.addEventListener("input", validatePassword);

function validatePassword(event) {
  inputPass.reportValidity();
  if (!inputPass.valid) {
    inputPass.validationMessage(
      "La contraseña tiene que tener al menos una letra mayúscula, minúscula, dígito y valor alfanuméricos",
    );
  } else {
    inputPass.validationMessage("");
  }
}
