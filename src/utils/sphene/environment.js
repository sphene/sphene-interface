export default class Environment {
  #failNext = false;

  constructor(instance) {
    this.instance = instance;
  }

  failNext() {
    this.#failNext = true;
  }

  resetForNextStep() {
    this.#failNext = false;
  }

  willFailNext() {
    return this.#failNext;
  }

  chainEvents(event, params, timeout) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (this.#failNext) {
          reject();
        } else {
          Sphene.triggerEvent(event, params);
          resolve();
        }
      }, timeout);
    });
  }
}
