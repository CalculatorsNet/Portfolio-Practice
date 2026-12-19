//Buttons
const oceanButton = document.getElementById("ocean");
const lavenderButton = document.getElementById("lavender");
const earthButton = document.getElementById("earth");
const windButton = document.getElementById("wind");
const sunsetbutton = document.getElementById("sunset");
const bananaButton = document.getElementById("bananas");
//All theme button
const themes = [oceanButton, lavenderButton, earthButton, windButton, sunsetbutton, bananaButton];

function setTheme(theme) {
  const background = document.body;
  if (theme === "ocean") {
    background.style.backgroundColor = "rgb(155, 190, 233)";
  } else if (theme === "sunset") {
    background.style.backgroundColor = "rgb(255, 196, 182)";
  } else if (theme === "lavender") {
    background.style.backgroundColor = "rgb(231, 219, 255)";
  } else if (theme === "earth") {
    background.style.backgroundColor = "rgb(234, 253, 232)";
  } else if (theme === "wind") {
    background.style.backgroundColor = "rgb(224, 242, 254) ";
  } else if (theme === "bananas") {
    background.style.backgroundColor = "#fcf9f3";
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
const paletteTable = document.querySelectorAll(".color-table");
let paletteOpen = false;
function paletteDisplay(visible) {
  let style = "block";
  if (visible) {
    //When clicked and it was visible before must hide the color table and enlarge opener
    paletteOpen = false;
    style = "none";
    paletteOpener.textContent = "Palette";
    paletteOpener.style.backgroundColor = "lightskyblue";
    paletteOpener.style.width = "140px";
    paletteOpener.style.height = "70px";
    paletteOpener.style.borderRadius = "10px";
  } else {
    //If color table was previously hidden then show it again and shrink the opener
    paletteOpen = true;
    paletteOpener.textContent = "Hide";
    paletteOpener.style.backgroundColor = "rgb(200, 50, 80)";
    paletteOpener.style.width = "50px";
    paletteOpener.style.height = "35px";
    paletteOpener.style.borderRadius = "4px";
  }
  paletteTable.forEach(element => {
    element.style.display = style;
  });
}

paletteOpener.addEventListener("click", (e) => {
  paletteDisplay(paletteOpen);
});

let funButton = document.getElementById("fun");

document.body.addEventListener("click", (e) => {
  //temporarily stop if plaette open
  if (!paletteOpen) {
    //Adds page position as parameter instead of clinetX and clientY which would not account for scrolling
    createCircle(e.pageX, e.pageY);
  }
});

function createCircle(x,y) {
  let circle = document.createElement("div");
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  let size = Math.floor(Math.random() * 51) + 50;
  circle.style.position = "absolute";
  circle.style.left = "0";
  circle.style.top = "0";
  circle.style.width = `${size}px`;
  circle.style.height = `${size}px`;
  circle.style.borderRadius = "50%";
  circle.style.backgroundColor = `rgba(${r}, ${g}, ${b}, .5)`;
  //Prevents blocking clicks
  circle.style.pointerEvents = "none";
  circle.style.zIndex = -1;
  //move to that position with offset of half width and height to center
circle.style.transform = `translate(${x-(Math.floor(size/2))}px, ${y-Math.floor(size/2)}px)`;
  document.body.appendChild(circle);
}


//Change the gallery textContent
let caption1 = document.getElementById("cat-image-1");

//Get x and y of image and add width and height to it to get boundary of image
// If there is a click in that area then change the caption to match the cat type
