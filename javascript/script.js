let cars=[

{

name:"BMW M5 Competition",
price:"120000$",
engine:"V8 Twin Turbo",
speed:"305 km/h",
year:"2024",

image:"https://images.unsplash.com/photo-1555215695-3004980ad54e"

},

{

name:"Mercedes AMG GT",
price:"140000$",
engine:"V8",
speed:"315 km/h",
year:"2024",

image:"https://images.unsplash.com/photo-1617788138017-80ad40651399"

},

{

name:"Audi RS7",
price:"130000$",
engine:"V8",
speed:"305 km/h",
year:"2024",

image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6"

}

];

let extra=
JSON.parse(
localStorage.getItem("cars")
)||[];

cars=[...cars,...extra];

displayCars(cars);

function displayCars(data){

let container=
document.getElementById("carsContainer");

if(!container)return;

container.innerHTML="";

data.forEach(car=>{

container.innerHTML+=`

<div class="card">

<img src="${car.image}">

<h2>${car.name}</h2>

<p>Price:${car.price}</p>

<p>${car.engine}</p>

<p>${car.speed}</p>

<button onclick="details('${car.name}')">

View Details

</button>

</div>

`;

})

}

function details(car){

localStorage.setItem(
"selectedCar",
car
);

window.location=
"details.html";

}

let search=
document.getElementById("search");

if(search){

search.addEventListener("keyup",()=>{

let value=
search.value.toLowerCase();

let filtered=
cars.filter(car=>

car.name.toLowerCase()
.includes(value)

);

displayCars(filtered);

})

}

let dark=
document.getElementById("darkBtn");

if(dark){

dark.onclick=()=>{

document.body.classList.toggle("dark");

}

}