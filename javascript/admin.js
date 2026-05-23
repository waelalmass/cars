document.getElementById(
"add"
).onclick=function(){

let car={

name:
document.getElementById(
"name"
).value,

price:
document.getElementById(
"price"
).value,

engine:
document.getElementById(
"engine"
).value,

speed:
document.getElementById(
"speed"
).value,

image:
document.getElementById(
"image"
).value

};

let cars=
JSON.parse(
localStorage.getItem(
"cars"
)
)||[];

cars.push(car);

localStorage.setItem(
"cars",
JSON.stringify(cars)
);

alert(
"Car Added"
);

}