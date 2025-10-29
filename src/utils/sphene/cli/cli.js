import Sphene from '../sphene'
import UI from './ui'

export default class CLI {
  static ui = UI; 

  static displayTextBox(text) {
    Sphene.triggerEvent('onDisplayTextBox', text);
  }

  static removeTextBox(withFade) {
    Sphene.triggerEvent('onRemoveTextBox', withFade);
  }

  static displaySubTitle(text) {
    Sphene.triggerEvent('onDisplaySubTitle', text);
  }

  static removeSubTitle() {
    Sphene.triggerEvent('onRemoveSubTitle');
  }
}
