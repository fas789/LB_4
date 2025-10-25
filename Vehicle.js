export class Vehicle {
  #brand;      
  #speed;      
  #isRunning;   

  constructor(brand = "Unknown", speed = 0) {
    this.#brand = brand;
    this.#speed = speed;
    this.#isRunning = false;
  }
  get brand() {
    return this.#brand;
  }

  get speed() {
    return this.#speed;
  }

  get isRunning() {
    return this.#isRunning;
  }

  set brand(newBrand) {
    if (newBrand && typeof newBrand === 'string') {
      this.#brand = newBrand;
    } else {
      console.error("Brand must be a non-empty string");
    }
  }

  set speed(newSpeed) {
    if (typeof newSpeed === 'number' && newSpeed >= 0) {
      this.#speed = newSpeed;
    } else {
      console.error("Speed must be a non-negative number");
    }
  }

  set isRunning(status) {
    if (typeof status === 'boolean') {
      this.#isRunning = status;
    } else {
      console.error("isRunning must be a boolean");
    }
  }

  show() {
    console.log(`Vehicle: ${this.#brand}, Speed: ${this.#speed}km/h, Engine: ${this.#isRunning ? 'On' : 'Off'}`);
  }

  delete() {
    Object.keys(this).forEach(key => {
      if (this[key] && typeof this[key] === 'object') {
        this[key] = null;
      }
    });
    console.log(`Vehicle ${this.#brand} has been deleted`);
  }

  copy() {
    return this;
  }
  #startEngine() {
    this.#isRunning = true;
    console.log(`Engine of ${this.#brand} started!`);
  }

  publicStart() {
    this.#startEngine();
  }

  static clone(vehicle) {
    return new Vehicle(vehicle.#brand, vehicle.#speed);
  }
}