const veto = document.querySelector(".veto");
const test = document.querySelector(".TEST");

const maps = [
  {
    id: 1,
    name: "Overpass",
    photo: "./images/overpass.avif",
  },

  {
    id: 2,
    name: "Dust2",
    photo: "./images/dust2.webp",
  },
  {
    id: 3,
    name: "Inferno",
    photo: "./images/inferno.jpeg",
  },
  {
    id: 4,
    name: "Mirage",
    photo: "./images/mirage.png",
  },
  {
    id: 5,
    name: "Ancient",
    photo: "./images/ancient.png",
  },
  {
    id: 6,
    name: "Nuke",
    photo: "./images/nuke.png",
  },
  {
    id: 7,
    name: "Train",
    photo: "./images/train.png",
  },
];

const newMaps = [];

const inferno = maps.filter((map) => map.name === "Inferno");
const dust2 = maps.filter((map) => map.name === "Dust2");
const train = maps.filter((map) => map.name === "Train");
const nuke = maps.filter((map) => map.name === "Nuke");
const ancient = maps.filter((map) => map.name === "Ancient");
const mirage = maps.filter((map) => map.name === "Mirage");
const overpass = maps.filter((map) => map.name === "Overpass");
const everything = maps.filter((map) => map.id < 8);

console.log(inferno);

const renderMap = (item) => {
  veto.innerHTML = "";
  item.forEach((item) => {
    veto.innerHTML += `
    <div class="veto1">
          <div class="team">
            <div class="logo"></div>
            <div class="ban">BAN ${item.name}</div>
          </div>
          <div class="map">
            <img class="mapPhoto" src="${item.photo}" alt="${item.name}" />
          </div>
        </div>
    `;
  });
};

const showInferno = () => {
  renderMap(inferno);
};
console.log(newMaps);

const showDust2 = () => {
  renderMap(dust2);
};
const showTrain = () => {
  renderMap(train);
};

const showNuke = () => {
  renderMap(nuke);
};

const showAncient = () => {
  renderMap(ancient);
};

const showMirage = () => {
  renderMap(mirage);
};

const showOverpass = () => {
  renderMap(overpass);
};

const showAll = () => {
  renderMap(everything);
};

const addMap = (mapName) => {
  const found = maps.find((map) => map.name === mapName);
  renderMap(newMaps);
};

// const nums = [2, 4, 6, 5, 11, 8, 7];
// const newNums = nums.filter((num) => num % 2 === 0);

// console.log(newNums);

// const nums = [1, 4, 5];
// const newNums = nums.reduce((a, b) => {
//   return a < b ? b : a;
// }, 0);

// console.log(newNums);

// const ug = ["aa", "bb"];
// const shineug = ug.map((useg) => {
//   return useg.toUpperCase();
// });
// console.log(shineug);

const ners = [
  {
    name: "bob",
  },
  {
    name: "Jane",
  },
];
// console.log(ners.length);
// const newNers = ners.filter((ner) => ner.name === "bob");
// console.log(newNers);

// console.log(ners[0].name);
// console.log(ners[1].name);

const too = [{ price: 100 }, { price: 200 }];
let total = 0;

const firstVal = too[0].price;
const secVal = too[1].price;
console.log(firstVal + secVal);
