import { Vehicle } from './Vehicle.js';

export class Car extends Vehicle {

  #doorCount;   

  constructor(brand = "Unknown", speed = 0, doorCount = 4) {
    super(brand, speed);
    this.#doorCount = doorCount;
  }


  get doorCount() {
    return this.#doorCount;
  }

  set doorCount(count) {
    if (typeof count === 'number' && count >= 2 && count <= 6) {
      this.#doorCount = count;
    } else {
      console.error("Door count must be between 2 and 6");
    }
  }

  show() {
    console.log(`Car: ${this.brand}, Speed: ${this.speed}km/h, Engine: ${this.isRunning ? 'On' : 'Off'}, Doors: ${this.#doorCount}`);
  }

  copy() {
    return this;
  }

  static clone(car) {
    return new Car(car.brand, car.speed, car.doorCount);
  }
}