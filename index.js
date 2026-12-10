const body = document.querySelector("body");

const buttonGrid = document.createElement("button");
buttonGrid.textContent = "Grid Size";
buttonGrid.style.color = "Black";
buttonGrid.style.fontSize = "20px";
body.appendChild(buttonGrid);

function createDivs(gridSize) {
  let boxSize = 960 / gridSize;
  let numOfDivs = gridSize * gridSize;

  for (let i = 1; i <= numOfDivs; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("items", i);
    newDiv.style.height = `${boxSize}px`;
    newDiv.style.width = `${boxSize}px`;
    gridDiv.appendChild(newDiv);
  }
}
let opacityCounter = 0;
function createRandomRgb() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  opacityCounter = opacityCounter + 0.1;
  return `rgba(${r}, ${g}, ${b}, ${opacityCounter})`;
}

const gridDiv = document.createElement("div");
gridDiv.classList.add("grid-container");
body.appendChild(gridDiv);

createDivs(16);

gridDiv.addEventListener("mouseover", (event) => {
  event.target.style.backgroundColor = createRandomRgb();
});

buttonGrid.addEventListener("click", () => {
  let resp = Number(prompt("Change the grid size to: ", "eg: 64"));
  console.log(resp);

  if (resp === 0) {
    alert("size can't be 0");
  } else if (resp > 0 && resp <= 100) {
    console.log(resp);
    //fucntion for grid generation
    createGrid(resp);
  } else if (resp > 100) {
    alert("Max is 100");
  } else {
    alert("Invalid response");
  }
});

function createGrid(size) {
  const div = document.querySelectorAll(".items");
  for (let j = 0; j < div.length; j++) {
    div[j].remove();
  }

  createDivs(size);
}
