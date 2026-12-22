const greetingButton = document.getElementById("btn");
const showButton = document.getElementById("showButton");
const lamp = document.getElementById("lamp");
const toggleLamp = document.getElementById("toggleLamp");

greetingButton.addEventListener("click", () => {
  alert("Привіт тобі, клацальщик!");
});

showButton.addEventListener("click", (event) => {
  event.preventDefault();

  if (showButton.nextElementSibling?.tagName === "BUTTON") return;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Натисни мене";
  showButton.after(button);
});

toggleLamp.addEventListener("click", () => {
  const isOn = lamp.style.backgroundColor === "yellow";
  lamp.style.backgroundColor = isOn ? "grey" : "yellow";
  lamp.style.borderColor = isOn ? "darkgray" : "white";
});
