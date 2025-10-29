import GameStates from './gamestates'

export default class Game {
  #gameState = GameStates.MAIN_MENU;

  constructor(instance) {
    this.instance = instance;
  }

  start() {
      let failState = this.instance.dev.willFailNext();
      this.resetForNextStep();

      return new Promise((resolve, reject) => {
        if (!failState) {
          resolve(true);
        } else {
          reject(false);
        }
      });
    }

  get gameState() {
    return this.#gameState;
  }
}
