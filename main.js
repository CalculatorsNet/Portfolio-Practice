//Solid
const oceanButton = document.getElementById("ocean");
const lavenderButton = document.getElementById("lavender");
const earthButton = document.getElementById("earth");
const windButton = document.getElementById("wind");
const sunsetbutton = document.getElementById("sunset");
const bananaButton = document.getElementById("bananas");

//Gradients
const redButton = document.getElementById("red");
const blueButton = document.getElementById("blue");
const greenButton = document.getElementById("green");
const creamButton = document.getElementById("cream");

//Effects
const dotsButton = document.getElementById("dots");
const linesButton = document.getElementById("lines");
const specialButton = document.getElementById("special");
const rotatingButton = document.getElementById("rotating_squares");

//All theme button
const themes = [oceanButton, lavenderButton, earthButton, windButton, sunsetbutton, bananaButton, redButton, blueButton, greenButton, creamButton, dotsButton, linesButton, specialButton, rotatingButton];

//apply backgrounds for the dots and lines
dotsButton.style.backgroundColor = "#fcf9f3";
dotsButton.style.backgroundImage = "radial-gradient(rgba(120, 100, 80, 0.45) 1.5px, transparent 1.5px)";
dotsButton.style.backgroundSize = "12px 12px";

linesButton.style.backgroundColor = "#fcf9f3";
linesButton.style.backgroundImage = "repeating-linear-gradient(45deg, rgba(120, 100, 80, 0.35) 0 2px, transparent 2px 12px)";
linesButton.style.backgroundSize = "16px 16px";
function clearCanvas() {
  ctx.save();
  ctx.filter = "none";
  ctx.clearRect(0, 0, background.width, background.height);
  ctx.restore();
  ctx.filter = "none";
}
//store current theme
let currentTheme;
function setTheme(theme) {
  const background = document.body;
  clearCanvas();
  currentTheme = theme;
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
  } else if (theme === "red") {
        gradient("red");
  } else if (theme === "green") {
    gradient("green");
  } else if (theme === "blue") {
    gradient("blue");
  } else if (theme === "cream") {
    gradient("cream");
  } else if (theme === "dots") {
    background.style.backgroundColor = "";
    dots();
  } else if (theme === "lines") {
    background.style.backgroundColor = "";
    lines();
  } else if (theme === "special") {
    background.style.backgroundColor = "";
    special();
  } else if (theme === "rotating_squares") {
    background.style.backgroundColor = "";
    rotatingSquares();
  }
}
themes.forEach((theme) => {
  theme.addEventListener("click", (e) => {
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
    paletteOpener.textContent = "Styles";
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



//Change the gallery textContent
let cat1 = document.getElementById("cat1");
let cat2 = document.getElementById("cat2");
let cat3= document.getElementById("cat3");
let cat4= document.getElementById("cat4");
let cat5= document.getElementById("cat5");

let fig1 = document.getElementById("fig1");
let fig2 = document.getElementById("fig2");
let fig3= document.getElementById("fig3");
let fig4= document.getElementById("fig4");
let fig5= document.getElementById("fig5");

let caption1 = document.getElementById("cat-image-1");
let caption2 = document.getElementById("cat-image-2");
let caption3= document.getElementById("cat-image-3");
let caption4 = document.getElementById("cat-image-4");
let caption5 = document.getElementById("cat-image-5");
//Get x and y of image and add width and height to it to get boundary of item
function checkArea(x, y) {
  //Get positions of cat figures
  let fig1Pos = fig1.getBoundingClientRect();
  let fig2Pos = fig2.getBoundingClientRect();
  let fig3Pos = fig3.getBoundingClientRect();
  let fig4Pos = fig4.getBoundingClientRect();
  let fig5Pos = fig5.getBoundingClientRect();

  let figures = [fig1Pos, fig2Pos, fig3Pos, fig4Pos, fig5Pos];
  let images = [cat1, cat2, cat3, cat4, cat5];
  let imageSources = ["https://imgs.search.brave.com/cJvRDM7VhHiP1VAmi5Z5dlOkd9fl02Bkt4neYTFLlZ4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/c2hvcGlmeS5jb20v/cy9maWxlcy8xLzA1/ODIvODM0OS8xNDc4/L2ZpbGVzL2FuaW1h/bC1jYXQtcGV0LWNv/bmNlcHQtc2VyZW5n/ZXRpLW9uLTYwMG53/LTE5NDk1NDM3NDAu/d2VicD92PTE3ODc2/NDA4NDQ",
    "https://images.litter-robot.com/media/wysiwyg/bombay-cat11.png", "https://images.litter-robot.com/media/wysiwyg/KURILIAN_BOBTAIL_Femmina_Jasmin.jpeg",
    "https://images.litter-robot.com/media/wysiwyg/ocicat11.png", "https://images.litter-robot.com/media/wysiwyg/bengal-cat6.png"];
  let captions = [caption1, caption2, caption3, caption4, caption5];
  let captionTexts = ["Serengeti", "Bombay", "Kurilian Bobtail", "Ocicat", "Bengal"];
  //check if click was in the area of first cat
  // Since getBoundingClientRect gets position at top left corner must add width and height ot get total area and must convert using parseInt to Base 10
  // Change: since inline no need for parseInt can just use left and right
    for (var i = 0; i < figures.length; i++) {
      //If it is in the area then show image and change caption to cat name (test with cow)
      //       //remove hidden aspect and show again
      if (x >= figures[i].left && x <= figures[i].right
        && y >= figures[i].top && y <= figures[i].bottom) {
        images[i].classList.remove("hidden", "opacity-0");
        images[i].src = imageSources[i];
        captions[i].textContent = captionTexts[i];
        //Don't create a paint splatter on the image
        return false;
      }
    }
    //Check if in the area of the palette
    // paletteTable is a node list so must get the first one since that is the only real paletteTable
    let paletteTablePos = paletteTable[0].getBoundingClientRect();
    let paletteOpenerPos = paletteOpener.getBoundingClientRect();
    if ((x >= paletteTablePos.left && x <= paletteTablePos.right
      && y >= paletteTablePos.top && y <= paletteTablePos.bottom && paletteTablePos.width > 0 && paletteTablePos.height > 0) || (x >= paletteOpenerPos.left && x <= paletteOpenerPos.right
        && y >= paletteOpenerPos.top && y <= paletteOpenerPos.bottom && paletteOpenerPos.width >0 && paletteOpenerPos.height > 0)) {
     //Don't create paint splatter on the paletteTable or the palette opener
      return false;
    }

  let footerPos = document.getElementById("footer").getBoundingClientRect();
  //far left; far right; lower than top
  if (x <= footerPos.left || x >= footerPos.right || y >= footerPos.top) {
    console.log(x, y);

    return false;
  }
    return true;
 }

//Background patterns
// Initialize
let background = document.getElementById("background");
//Get the functions that come with 2d
let ctx = background.getContext("2d");
background.width = window.innerWidth;
background.height = window.innerHeight;
background.style.position = "fixed";
background.style.zIndex = "-1";

//Perlin noise initialization
let noise;
function dots() {
  clearCanvas();
  noise = new Noise(Math.random());
  let spacing = 25;
  for (var i = 0; i < window.screen.height; i+=spacing) {
    for (var j = 0; j < window.screen.width; j += spacing) {
      let size = Math.random() * 5 + 1;
      let opacity;
      if (size > 1) {
        opacity = 1;
      } else {
        opacity = size;
      }
      ctx.fillStyle = "rgba(120, 100, 80, 0.3) ";
      ctx.fillRect(j, i, size, size);
    }
  }
}
function lines() {
  clearCanvas();
  noise = new Noise(Math.random());
  let length = 70;
  let spacing = 70;
  let thickness = 2;
  for (var x = 0; x < background.width; x += spacing) {
    for (var y = 0; y < background.height; y += spacing) {
      let direction = Math.floor(Math.random() * 4) + 1;
      if (direction === 1) {
        ctx.beginPath();
        //start
        ctx.moveTo(x, y);
        ctx.lineTo(x + length, y + length);
        ctx.strokeStyle = "rgba(120, 100, 80, 0.3)";
        ctx.lineWidth = thickness;
        ctx.stroke();
      }
      if (direction === 2) {
        ctx.beginPath();
        //start
        ctx.moveTo(x, y);
        ctx.lineTo(x + length, y);
        ctx.strokeStyle = "rgba(120, 100, 80, 0.3)";
        ctx.lineWidth = thickness;
        ctx.stroke();
      }
      if (direction === 3) {
        ctx.beginPath();
        //start
        ctx.moveTo(x, y);
        ctx.lineTo(x , y+length);
        ctx.strokeStyle = "rgba(120, 100, 80, 0.3)";
        ctx.lineWidth = thickness;
        ctx.stroke();
      }
      if (direction === 4) {
        ctx.beginPath();
        //start
        ctx.moveTo(x, y);
        ctx.lineTo(x , y);
        ctx.strokeStyle = "rgba(120, 100, 80, 0.3)";
        ctx.lineWidth = thickness;
        ctx.stroke();
      }
    }
  }
}

function gradient(color, button) {
  clearCanvas();
  noise = new Noise(Math.random());
  let spacing = 30;
  let scale = 0.003;
  let w;
  let h;
  //filter function allows blur on shpaes
  ctx.filter = "blur(15px)";
  let realCanvas;
  let realCtx;
  if (button) {
    //width and height of the buttons if gradient is for the button display
     w = 60;
    h = 40;
    //must change the canvas from the background to the button
    realCanvas = document.createElement("canvas");
    realCtx = realCanvas.getContext("2d");
        realCanvas.width = w;
        realCanvas.height = h;
  } else {
    w = background.width;
    h = background.height;
    realCtx = ctx;
  }
  realCtx.filter = "blur(15px)";
  let colorCode;
  //start at negative values and add spacing to width to remove the faded white borders
  for (let x = -spacing; x < w + spacing; x += spacing) {
    for (let y = -spacing; y < h; y += spacing) {
      // let r = Math.floor(Math.random() * 156) + 100;
      // // let g = Math.floor(Math.random() * 256);
      // // let b = Math.floor(Math.random() * 256);
      // let width = Math.floor(Math.random() * 101) + 100;
      // let height = Math.floor(Math.random() * 101) + 100;
      //Normalize so that noise functions as a random() from 0 to 1 instead of -1 to 1
      let normalizedR = (noise.perlin2(x * scale, y * scale) + 1) * 0.5;
      let normalizedG = (noise.perlin2(x * scale + 100, y * scale + 100) + 1) * 0.5;
      let normalizedB = (noise.perlin2(x * scale + 200, y * scale + 200) + 1) * 0.5;
      let normalizedWidth = (noise.perlin2(x * scale + 300, y * scale + 300) + 1) * 0.5;
      let normalizedHeight = (noise.perlin2(x * scale + 400, y * scale + 400) + 1) * 0.5;
      //color value to output for buttons specifically
      if (color === "red") {
        //higher concentration of red
        let r = Math.floor(normalizedR * 156) + 100;
        realCtx.fillStyle = `rgba(${r}, 50, 100, .5)`;
        colorCode =`rgba(${r}, 50, 100, .5)`;
      } else if (color === "green") {
        //more green; increasing the multiplier makes the greens more vibrant
        let g = Math.floor(normalizedG * 131) + 100;
        realCtx.fillStyle = `rgba(10, ${g}, 120, .2)`;
        colorCode = `rgba(10, ${g}, 120, .2)`;
      } else if (color === "blue") {
        //color picker inspo:rgb(120, 193, 255)
        let g = Math.floor(normalizedG * 100) + 150;
        realCtx.fillStyle = `rgba(80, ${g}, 255, .9)`;
        colorCode = `rgba(80, ${g}, 255, .9)`;
      } else if (color === "cream") {
        //rgb inspo: rgb(255, 248, 232); g value changes
        let g = Math.floor(normalizedG * 24) + 232;
        let b = Math.floor(normalizedB * 30) + 220
        realCtx.fillStyle = `rgba(255, ${g}, ${b}, .3)`;
        colorCode = `rgba(255, ${g}, ${b}, .8)`;
      }

      let width = Math.floor(normalizedWidth * 101) + 100;
      let height = Math.floor(normalizedHeight * 101) + 100;

      realCtx.fillRect(x, y, width, height);
    }
  }
  if (button) {
    //converts the pixels on teh canvas into css that can be set as color for button
    return `url(${realCanvas.toDataURL()})`;  }
}

//When mouse moves the color changes
// Must initialize a and b (x and y)
function special(a = 0, b = 0, button) {
  clearCanvas();
  noise = new Noise(Math.random());
  let spacing = 40;
  let size = 20;

  let w;
  let h;
  let realCanvas;
  let realCtx;
  if (button) {
    //width and height of the buttons if special button  for the button display
     w = 60;
    h = 40;
    //must change the canvas from the background to the button
    realCanvas = document.createElement("canvas");
    realCtx = realCanvas.getContext("2d");
        realCanvas.width = w;
        realCanvas.height = h;
  } else {
    w = background.width;
    h = background.height;
    realCtx = ctx;
  }
  //Should create the squasres and increase the size of the squares at that positon as well as the color
  for (var x = 0; x < w; x += spacing) {
    for (var y = 0; y < h; y += spacing) {
      //check difference in x and y and if they are within 50 then change color and size
      let diffx = Math.abs(x - a);
      let diffy = Math.abs(y - b);
      if (diffx <= 35 && diffy <= 35) {
        realCtx.fillStyle = `rgba(${Math.min(255, 20 * diffx)}, 100, 30, 0.3)`;
        //Keep size at least 20 so it never becomes negative near the 35px edge
        size = Math.max(20, 70 - (0.5 * ((diffx * 5) + (diffy * 5))));
      } else {
        realCtx.fillStyle = `rgba(20 ,100, 80, 0.3) `;
        size = 20;
      }
      //offset so that they are centered
      let offset = size / 2;
      realCtx.fillRect(x - offset, y - offset, 20 ,  20);
    }
  }

  if (button) {
    //converts the pixels on teh canvas into css that can be set as pattern for button
    return `url(${realCanvas.toDataURL()})`;  }
}
document.body.addEventListener("mousemove", (e) => {
  if (currentTheme === "special") {
    special(e.clientX, e.clientY);
  }
});


//Rotating squares background effect
function rotatingSquares() {
  let size = 20;
  let spacing = 40;
  let angle = performance.now() * 0.002;
  let number_of_runs = 0;
  for (let i = 0; i < background.width; i += spacing) {
    for (let j = 0; j < background.height; j += spacing) {
      number_of_runs++;
     //alternate between orange and blue
      if (number_of_runs % 2 == 0) {
        ctx.fillStyle = `rgba(255, 126, 54, 0.7)`;
      } else {
        ctx.fillStyle = `rgba(94, 200, 255, 0.7)`;
     }

      ctx.save();
      //shifts center of rotation to the center of the square
      ctx.translate(i + size / 2, j + size / 2);
      //spins
      ctx.rotate(angle);
      ctx.fillRect(-size / 2, -size / 2, size, size);
      ctx.restore();
    }
  }
}

function rotate() {
  if (currentTheme === "rotating_squares") {
    ctx.clearRect(0, 0, background.width, background.height);
    rotatingSquares();
  }
  requestAnimationFrame(rotate);
}

requestAnimationFrame(rotate);
//dots();
//lines();
//Fill gradient buttons with their respectibe colors
redButton.style.background = gradient("red", true);
greenButton.style.background = gradient("green", true);
blueButton.style.background = gradient("blue", true);
creamButton.style.background = gradient("cream", true);

//fill special button
// specialButton.style.background = special(0, 20, true);
specialButton.style.backgroundColor = "#fcf9f3";
specialButton.style.backgroundImage = "radial-gradient(rgba(20, 100, 80, 0.45) 5px, transparent 5px)";
specialButton.style.backgroundSize = "12px 12px";

//Click Effect functions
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
let flakes = [];
function createFlake(x, y) {
  let flake = document.createElement("div");
  let size = Math.floor(Math.random() * 16) + 5;
  //Has to be a minimum of .1 for visibility
  let opacity = Math.max(Math.random(), .1);
  flake.style.position = "absolute";
  flake.style.left = "0";
  flake.style.top = "0";
  flake.style.width = `${size}px`;
  flake.style.height = `${size}px`;
  flake.style.borderRadius = "50%";
  flake.style.backgroundColor = `rgba(255, 255, 255, ${opacity})`;
  flake.style.pointerEvents = "none";
  flake.style.zIndex = -1;
  flake.style.transform = `translate(${x-(Math.floor(size/2))}px, ${y-Math.floor(size/2)}px)`;
  document.body.appendChild(flake);

  //to store the position of flakes an dmake them fall down splatter
  flakes.push({
    element: flake,
    x: x,
    y: y,
    //different speeds for maximum appeal; changes every second
    speed: (Math.random() * 10 + 1) / size + 1,
  })
}
let footerHeight = document.getElementById("footer").offsetHeight;

function updateFlakes() {
    //limit to how far it can be so either the height of window or the scroll height in case you scrolled a lot
    const bottomLimit = Math.max(window.innerHeight, document.body.scrollHeight - footerHeight);
  noise = new Noise(Math.random());
  let scale = 0.005;

  flakes.forEach(flake => {
    let normalizedX = (noise.perlin2(flake.x * scale, flake.y * scale))
    flake.y += flake.speed;
    flake.x += (normalizedX*3+1) - (normalizedX*2 +1);
    //remove flake if it is past the limit
    if (flake.y >= bottomLimit) {
      flake.element.remove();
    } else {
      flake.element.style.transform = `translate(${flake.x}px, ${flake.y}px)`;
    }
  });

  requestAnimationFrame(updateFlakes);
}

//Allow for flakes to start falling when created
requestAnimationFrame(updateFlakes);

let balls = [];
//Up top so that there is a consistent seed for ball colors
let n = new Noise(Math.random());
function createBouncyBall(x, y) {
  let ball = document.createElement("div");
  let size = Math.floor(Math.random() * 31) + 10;
  let scale = .005;
  //Initialize noise so that it is between 0 and 1
  let nR = (n.perlin2(x * scale, y * scale) + 1) * 0.5;
  let nG = (n.perlin2(x * scale + 100, y * scale + 100) + 1) * .5;
  let nB = (n.perlin2(x * scale + 200, y * scale + 200) + 1) * .5;

  let r = Math.floor(nR * 255) + 1;
  let g = Math.floor(nG * 255) + 1;
  let b = Math.floor(nB * 255) + 1;

  ball.style.position = "absolute";
  ball.style.left = "0";
  ball.style.top = "0";
  ball.style.width = `${size}px`;
  ball.style.height = `${size}px`;
  ball.style.borderRadius = "50%";
  ball.style.backgroundColor = `rgba(${r}, ${g}, ${b}, .5)`;
  ball.style.pointerEvents = "none";
  ball.style.zIndex = -1;
  ball.style.transform = `translate(${x - (Math.floor(size / 2))}px, ${y - Math.floor(size / 2)}px)`;
  document.body.append(ball);
  //get a random number
  let velx = Math.random() * 3 + 1;
  let vely = Math.random() * 3 + 1;
  //make it negative occasionally
  velx *= Math.round(Math.random()) ? 1 : -1;
  vely *= Math.round(Math.random()) ? 1 : -1;
  balls.push({
    element: ball,
    x: x,
    y: y,
    velx: velx,
    vely: vely,
    size: size,
  })
}


function updateBalls() {
  //top of footer basically
  balls.forEach(ball => {
    //divide size by 2 to get left bounadry
    let left = 0;
    let right = window.innerWidth - ball.size / 2;
    let top = ball.size / 2;
    const bottom = Math.max(window.innerHeight - ball.size/2, document.body.scrollHeight - footerHeight - (ball.size/2));
    if (ball.x <= left || ball.x >= right) {
      ball.velx = -ball.velx;
    }
    if (ball.y <= top || ball.y >= bottom) {
      ball.vely = -ball.vely;
    }
    ball.x += ball.velx;
    ball.y += ball.vely;
    ball.element.style.transform = `translate(${ball.x}px, ${ball.y}px)`;
  });

  //move them
  requestAnimationFrame(updateBalls);
}

requestAnimationFrame(updateBalls);

//removes all ball elements
function destroyAllBalls() {
  balls.forEach(ball => {
    ball.element.remove();
  })

  balls = [];
}
//Click Events
let paintButton = document.getElementById("paint");
let snowFlakeButton = document.getElementById("snowflake");
let bouncyButton = document.getElementById("bouncy");

let clickEffectButtons = [paintButton, snowFlakeButton, bouncyButton];

let currentEffect = "paint";

clickEffectButtons.forEach(effectButton => {
  effectButton.addEventListener("click", (e) => {
    //set the corresponding click event
    currentEffect = effectButton.id;
    destroyAllBalls();
  });
});



//Handles clicks
document.body.addEventListener("click", (e) => {
     //Ok to get just the x and y position of mouse
  let makeEffect = checkArea(e.clientX, e.clientY);
  //Only make effects if there is no major element in the way that can't be controlled (style box)
  if (makeEffect) {
    if (currentEffect === "paint") {
      //Adds page position as parameter instead of clinetX and clientY which would not account for scrolling
      createCircle(e.pageX, e.pageY);
    } else if (currentEffect === "snowflake") {
      createFlake(e.pageX, e.pageY);
    } else if (currentEffect === "bouncy") {
      createBouncyBall(e.pageX, e.pageY);
    }
  }
});

//Snow button toggle
const snowToggle = document.getElementById("snow");
//set color of snowToggle initially
snowToggle.style.backgroundColor = "rgba(250, 100, 100, 0.5";
let snowing = null;
snowToggle.addEventListener("click", (e) => {
  if (snowing) {
    clearInterval(snowing);
    snowing = null;
    snowToggle.style.backgroundColor = "rgba(250, 100, 100, 0.5";
  } else {
    //random snowflake every .5 second
    snowing = setInterval(function () {
      let x = Math.floor(Math.random() * window.innerWidth);
      createFlake(x, 0);
    }, 500);
    snowToggle.style.backgroundColor = "rgba(100, 250, 100, 0.5";
  }
})
