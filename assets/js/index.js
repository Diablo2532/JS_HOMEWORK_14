const lampStatus = document.getElementById("lamp")
const divLampTonggel = document.getElementById("toggleLamp")
divLampTonggel.addEventListener('click', ()=> {
lampStatus.classList.toggle("is-on");
})