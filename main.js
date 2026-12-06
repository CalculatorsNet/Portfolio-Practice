//Buttons
const oceanButton = document.getElementById("ocean");
const fireButton = document.getElementById("fire");
const earthButton = document.getElementById("earth");
const windButton = document.getElementById("wind");
const sunsetbutton = document.getElementById("sunset");
const bananaButton = document.getElementById("bananas");
//All theme button
const themes = [oceanButton, fireButton, earthButton, windButton, sunsetbutton, bananaButton];

function setTheme(theme) {
  const background = document.body;
  if (theme === "ocean") {
    background.style.backgroundColor = "rgb(155, 190, 233)";
  } else if (theme === "sunset") {
    background.style.backgroundColor = "rgb(255, 196, 182)";
  } else if (theme === "fire") {
    background.style.backgroundColor = "rgb(226, 164, 164)";
  } else if (theme === "earth") {
    background.style.backgroundColor = "rgb(146, 193, 154)";
  } else if (theme === "wind") {
    background.style.backgroundColor = "rgb(224, 242, 254) ";
  } else if (theme === "bananas") {
    background.style.backgroundColor = "rgb(245, 252, 215)";
  }
}
themes.forEach((theme) => {
  theme.addEventListener("click", (e) => {
    console.log(theme.id);
    setTheme(theme.id);
  });
});


//Palette Opener
const paletteOpener = document.getElementById("color-table-opener");
