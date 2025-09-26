function toggleButton(button, isOn) {
  if (isOn) {
    button.classList.remove("off");
    button.classList.add("on");
    button.textContent = "On";
  } else {
    button.classList.remove("on");
    button.classList.add("off");
    button.textContent = "Off";
  }
}
