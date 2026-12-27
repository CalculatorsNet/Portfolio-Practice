# My Practice Portfolio

This is a personal website that I am working on building. It uses a basic web stack (HTML, CSS, Vanilla Javascript) + Tailwind CSS for a simple webpage that has a little information about myself.

![Landing Page](https://github.com/CalculatorsNet/Portfolio-Practice/blob/main/Demo%20Images/landing.png)
## Info
There is some information about my interests and hobbies. Since, I really like cats,  there are some tiles that you can click under the images section (titled **"Click Me"**) that reveal different cat breeds. Each one is in the form of a polaroid picture for a crafty style. Underneath the image, you can see the name of the breed in case you really like it!

## Styles
### Solid Colors
- 6 different colors for the background
  - Purple, Blue, Yellow-green, Blue-green, Red, and Cream (default)
### Gradients
- 4 gradient backgrounds
  - Red, Blue, Green, and Cream
- Originally, I used Math.random() to create overlapping rectangles of different sizes and colors
  - Colors were drastically different 
- Current gradients use Perlin Noise to create a smoother color with the same overlapping rectangle strategy with a blurred filter to blend the colors better
### Background Effects
#### Dots
![Dots](https://github.com/CalculatorsNet/Portfolio-Practice/blob/main/Demo%20Images/landing.png)
- This is the background pattern seen in the image above
- Dots of different sizes are mapped across the screen 
#### Lines
![Lines](https://github.com/CalculatorsNet/Portfolio-Practice/blob/main/Demo%20Images/lines.png)
- **First** pattern to be completed
- Plots lines in different directions until they cover the screen
#### Green Squares
![Green Squares](https://github.com/CalculatorsNet/Portfolio-Practice/blob/main/Demo%20Images/green%20squares.png)
- This was kind of random and I just wanted to experiment
- There are a series of green squares like the dots effect but all are the same size
- Squares in a certain radius from the pointer change color and are displaced slightly
#### Snow
- This one is my **favorite**
- As you might expect, snow falls from the screen 😱
### Click Events
#### Paint
- Every time you click, a circle of paint of different size and color gets splattered on the screen
#### Flakes
- If you really liked the snow background effect, you can create snow with every click on the webpage
#### Bouncy Balls
- Each click produces a randomly sized and colored ball that bounces across the screen
- Colors use Perlin Noise so if you click across different regions of the page there will be a specific color but different shades with every click
- If you refresh there will be a new seed and different colors 
- To remove all of the balls on the screen you can click on another click effect
## Reason
I built this portfolio website with the intentions of providing a little info about myself. I got a litlte carried away because I ended up spending more time adding new features and styles than actually providing info.

## Want to visit?
Here is the [link](https://calculatorsnet.github.io/Portfolio-Practice/)

# See you later
