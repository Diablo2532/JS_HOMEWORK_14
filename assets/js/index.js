const url = document.getElementById("showButton");
url.addEventListener("click", (event) => {
  event.preventDefault();
  const button = document.createElement("button");
  button.textContent = "Натисни мене";
  url.after(button);
});
