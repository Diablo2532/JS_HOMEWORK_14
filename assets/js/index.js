const greetingButton = document.getElementById("greetingButton");
const showButton = document.getElementById("showButton");
const createdButtonSlot = document.getElementById("createdButtonSlot");
const lamp = document.getElementById("lamp");
const toggleLamp = document.getElementById("toggleLamp");

greetingButton.addEventListener("click", () => {
  window.alert("Привіт тобі, клацальщику!");
});

showButton.addEventListener("click", () => {
  if (createdButtonSlot.firstElementChild) return;

  const button = document.createElement("button");
  button.className = "button";
  button.type = "button";
  button.textContent = "Натисни мене";
  button.addEventListener("click", () => {
    window.alert("Ти натиснув нову кнопку!");
  });
  createdButtonSlot.append(button);
  showButton.disabled = true;
  showButton.textContent = "Кнопку створено";
});

toggleLamp.addEventListener("click", () => {
  const isOn = lamp.classList.toggle("is-on");
  toggleLamp.setAttribute("aria-pressed", String(isOn));
  toggleLamp.textContent = isOn ? "Вимкнути" : "Увімкнути";
  lamp.setAttribute("aria-label", `Лампочка ${isOn ? "увімкнена" : "вимкнена"}`);
});
