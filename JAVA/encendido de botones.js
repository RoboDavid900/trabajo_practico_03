function toggleImage(num, button) {
  const img = document.getElementById("img" + num);
  
  if (img.style.display === "block") {
    img.style.display = "none";
    toggleButton(button, false); // false = apagado
  } else {
    img.style.display = "block";
    toggleButton(button, true); // true = encendido
  }
}
