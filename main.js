const oceanButton = document.getElementById("ocean");
const fireButton = document.getElementById("fire");
const earthButton = document.getElementById("earth");
const windButton = document.getElementById("wind");
const sunsetbutton = document.getElementById("sunset");
const bananaButton = document.getElementsByName("bananas");

const themes = [oceanButton, fireButton, earthButton, windButton, sunsetbutton, bananaButton];

themes.forEach((theme) => {
  theme.addEventListener("click", (e) => {
    console.log(theme.id);
  });
});
