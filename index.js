import { Car } from './Car.js';


const cars = [
  new Car("Toyota", 180, 4),
  new Car("Ford", 220, 2)
];

cars[0].show();
cars[1].show();

console.log("--- Demo ---");
const car1 = new Car("BMW", 200, 4);
car1.publicStart(); 
car1.show();

car1.speed = 250;
car1.doorCount = 2;
car1.show();

const clonedCar = Car.clone(car1);
console.log("Cloned car:");
clonedCar.show();
console.log("Are equal?", car1 === clonedCar); 

const copiedCar = car1.copy();
console.log("Copied car:");
copiedCar.show();
console.log("Are equal?", car1 === copiedCar); 