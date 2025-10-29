import Environment from './environment'
import Game from './game'

export default class Sphene {
  static #events = {};

  static name = "";
  static version = {
    major: 0,
    minor: 0,
    patch: 0,
    build: null,
  };

  static testOnly = true;

  static settings = {
    resolution: 1,
    options: {
      resolutions: [
        {
          width: 800,
          height: 600,
          depth: 32 
        },
        {
          width: 1920,
          height: 1080,
          depth: 32 
        }
      ]
    }
  }

  static debugMode = true;

  static dev = new Environment();
  static game = new Game();

  static quit() {
    console.log("DEV: quit");
    this.dev.resetForNextStep();
  }

  static registerEvent(eventName, callback) {
    if (this.#events[eventName] == null) {
      this.#events[eventName] = [];
    }

    for (let index in this.#events[eventName]) {
      if (this.#events[eventName][index] == callback) {
        return false;
      }
    }

    this.#events[eventName].push(callback);

    return true;
  }

  static unregisterEvent(eventName, callback = null) {
    if (this.#events[eventName] != null) {
      if (callback != null) {
        for (let index in this.#events[eventName]) {
          if (this.#events[eventName][index] == callback) {
            this.#events[eventName].splice(index, 1);
            return true;
          }
        }
      } else {
        delete this.#events[eventName];
        return true;
      }
    }

    return false;
  }

  static triggerEvent(eventName, ...vars) {
    console.log("DEV: Triggered " + eventName + " event");

    for (let index in this.#events[eventName]) {
      this.#events[eventName][index].apply(null, vars);
    }
  }

  static startBenchmark() {
    this.triggerEvent("onBenchmark");

    setTimeout(() => {
      Sphene.triggerEvent("onBenchmarkStateChange", {
        state: 0,
        message: "Preparing benchmark"
      });

      setTimeout(() => {
        Sphene.triggerEvent("onBenchmarkStateChange", {
          state: 2,
          score: 54000,
        });
      }, 10000);
    }, 2000);
  }

  static fetchBenchmarkLeaderboard() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve([
          {
            'position': 1,
            'score': 100,
            'version': 3,
            'date': '2020-01-01'
          },
          {
            'position': 2,
            'score': 200,
            'version': 3,
            'date': '2020-01-02'
          },
        ]);
      });  
    }, 100);
  }

  static fetchBenchmarkLegacyLeaderboard() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve([
          {
            'position': 1,
            'score': 100,
            'version': 1,
            'date': '2020-01-01'
          },
          {
            'position': 2,
            'score': 200,
            'version': 1,
            'date': '2020-01-02'
          },
        ]);
      });  
    }, 100);
  }

  static fetchBenchmarkHistory() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve([]);
      });  
    }, 100);
  }
}

let internals = {};

// Internal simulation.
internals = {
  start() {
    internals.start();
  },

  start() {
    Sphene.name = "Sphene";
    Sphene.version = {
      major: 0,
      minor: 1,
      patch: 0,
      build: "dev"
    }

    Sphene.triggerEvent("onSpheneReady");
    //Sphene.triggerEvent("onBenchmarkMenu");
  }
};

document.onreadystatechange = () => {
  if (document.readyState === "complete") {
    internals.start();
  }
};
