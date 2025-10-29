<template>
  <div :class="['with-background', { 'hide-background': state == 1 }]">
    <game v-if="state == 1" />

    <div class="benchmark">
      <img src="../../assets/logo.png" :class="['logo', { 'hide-logo': state == 1 || state == 2 || (state == 3 && score > 0) }]" alt="Sphene logo" />

      <div class="information" v-if="state >= 0 && state < 2">
        <h1>{{ message }}<span class="loading-ellipsis"></span></h1>
        <span style="white-space: pre; text-align: justify;">{{ subMessage }}</span>
      </div>

      <div class="information error" v-if="state == 3">
        <h1 class="error">{{ message }}</h1>
      </div>

      <div class="score-container" v-if="state == 2 || (state == 3 && score > 0)">
        <div class="score-box">
          <h1>Your benchmark score:</h1>

          <vue3-autocounter ref='counter' :startAmount='0' :endAmount='score' :duration='3' prefix="" suffix="" separator="," decimalSeparator="" :decimals="0" :autoinit='true' @finished="showButtons = true" />
        </div>
      </div>

      <div class="buttons" v-if="state == 2 || state == 3" :class="{ 'visible-buttons': showButtons == true || state == 3 }">
        <button class="button benchmark-menu-btn" @click="menu">Return to menu</button>
        
        <button class="button benchmark-quit-btn" :disabled="buttonPressed" @click="quit">Quit</button>
      </div>
    </div>
  </div>
</template>

<script>
import Vue3autocounter from 'vue3-autocounter';
import { mapMutations } from 'vuex';
import Game from '../game/Index';

export default {
  name: 'Benchmark',
  data: () => ({
    state: -1,
    message: "Preparing benchmark",
    subMessage: "",
    score: 0,
    showButtons: false,
    buttonPressed: false
  }),
  components: {
    'vue3-autocounter': Vue3autocounter,
    'game': Game
  },
  beforeMount() {
    Sphene.registerEvent('onBenchmarkStateChange', this.onBenchmarkStateChange);
  },
  beforeUnmount() {
    Sphene.unregisterEvent('onBenchmarkStateChange', this.onBenchmarkStateChange);
  },
  mounted() {
    this.setBenchmarkRun(true);
  },
  methods: {
    onBenchmarkStateChange(options) {
      for (let key in options) {
        if (options.hasOwnProperty(key)) {
          this[key] = options[key];
        }
      }
    },
    menu() {
      this.$router.push({name: 'BenchmarkMenu', params: {}});
    },
    quit() {
      Sphene.quit();
    },
    ...mapMutations({
      setBenchmarkRun: 'setBenchmarkRun'
    })
  },
}
</script>

<style lang="scss" scoped>
.benchmark {
  position: relative;
  margin: 0 auto;
  width: 100%;
  height: 100%;
  text-align: center;
  padding-top: 7.5rem;
}

.hide-background {
  &:before {
    opacity: 0 !important;
    transition: opacity 1s ease-out;
  }
}

.with-background:before {
  opacity: 1;
  transition: opacity 1s ease-in;
}

.logo {
  width: 15vw;
  height: auto;
  opacity: 1;
  transition: opacity 1s ease-in;
}

.hide-logo {
  opacity: 0;
  transition: opacity 1s ease-out;
}

.score-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  & > .score-box {
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 0.5rem;
    padding: 1rem;
    color: white;
    font-size: 10rem;
    font-weight: bold;
    text-align: center;
    min-width: 50rem;

    & > h1 {
      font-size: 2rem !important;
      margin-bottom: 0;
      text-align: left;
      font-weight: normal;
    }
  }
}

.information {
  position: absolute;
  text-align: center;
  bottom: 7.5rem;
  width: 100%;
  font-weight: bold;

  h1 {
    font-size: 2rem;
  }
}

.error {
  color: #ff0000;
  bottom: 15rem !important;
}

.buttons {
  position: absolute;
  bottom: 8rem;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;

  &.visible-buttons {
    opacity: 1;
    transition: opacity 1s ease-in;
  }
}

.button {
  background-color: #4CAF50;
  border: none;
  color: white;
  padding: 0.6rem 1.3rem;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 0.8rem;
  margin: 0.3rem 0.25rem;
  cursor: pointer;
  min-width: 10rem;

  &:disabled {
    background-color: #8BC34A !important;
  }
}

.button-row:first-of-type {
  margin-top: 3rem;
}

.benchmark-menu-btn {
  background-color: #008CBA;

  &:hover {
    background-color: #0077b3;
  }
}

.benchmark-quit-btn {
  background-color: #f44336;

  &:hover {
    background-color: #da190b;
  }

  &:disabled {
    background-color: #e57373 !important;
  }
}

.loading-ellipsis::after {
  position: absolute;
  display: inline-block;
  animation: dotty steps(1, end) 3s infinite;
  content: '';
}

@keyframes dotty {
    0%   { content: ''; }
    25%  { content: '.'; }
    50%  { content: '..'; }
    75%  { content: '...'; }
    100% { content: ''; }
}
</style>
