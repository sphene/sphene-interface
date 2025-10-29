<template>
  <div>
    <debug class="debug-container w-full" v-if="debugMode == true" />
    <span class="version" ref="version"></span>
    <div :class="{ 'with-debugger': debugMode == true }" id="app">
      <router-view v-slot="{ Component, route }">
        <transition appear mode="out-in" :name="(route.meta.transition || route.params.transition) || 'none'">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<script>
import Background from './assets/background.png';
import Logo from './assets/logo.png';
import Debug from './views/debug/Index.vue';

export default {
  components: {
    Debug
  },
  beforeMount() {
    this.preloadImages();

    Sphene.registerEvent('onSpheneReady', this.onSpheneReady);
    Sphene.registerEvent('onGameStarted', this.onGameStarted);

    Sphene.registerEvent('onLoadStart', this.onLoadStart);
    Sphene.registerEvent('onFirstSetup', this.onFirstSetup);
    Sphene.registerEvent('onBenchmark', this.onBenchmark);
    Sphene.registerEvent('onBenchmarkMenu', this.onBenchmarkMenu);
    Sphene.registerEvent('onError', this.onError);

    this.$router.push('/').catch(console.error); // Make sure we are on the index when the page loads.
  },
  beforeUnmount() {
    Sphene.unregisterEvent('onSpheneReady', this.onSpheneReady);
    Sphene.unregisterEvent('onGameStarted', this.onGameStarted);

    Sphene.unregisterEvent('onLoadStart', this.onLoadStart);
    Sphene.unregisterEvent('onFirstSetup', this.onFirstSetup);
    Sphene.unregisterEvent('onBenchmark', this.onBenchmark);
    Sphene.unregisterEvent('onBenchmarkMenu', this.onBenchmarkMenu);
  },
  props: {
    withBackground: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    debugMode() {
      return Sphene.debugMode;
    }
  },
  methods: {
    preloadImages() {
      var backgroundImage = new Image();
      backgroundImage.src = Background;

      var logoImage = new Image();
      logoImage.src = Logo;
    },
    onSpheneReady() {
      this.$refs.version.innerHTML = `${Sphene.name} v${Sphene.version.major}.${Sphene.version.minor}.${Sphene.version.patch}${Sphene.version.build ? `.${Sphene.version.build}` : ''}`;
    },
    onMainMenu() {
      this.$router.push({name: 'Menu', params: {transition: 'fade'}});
    },
    onLoadStart(game) {
      this.$router.push({name: 'LoaderInfo', params: {game: game}});
    },
    onFirstSetup(game) {
      this.$router.push({name: 'LoaderSetup', params: {game: game}});
    },
    onBenchmark() {
      this.$router.push({name: 'Benchmark', params: {}});
    },
    onBenchmarkMenu() {
      this.$router.push({name: 'BenchmarkMenu', params: {}});
    },
    onGameStarted(game) {
      if (game == null) {
        game = 'san-andreas';
      }

      this.$router.push({name: 'Game', params: {game: game}});
    },
    onError(code, error) {
      this.$router.push({name: 'GameError', params: {code: code, error: error}});
    }
  },
  data: () => ({
    
  })
}
</script>

<style lang="scss">
@font-face {
  font-family: 'Karla';
  src: url('assets/fonts/Karla.ttf') format("truetype-variations");
  font-weight: 1 999;
}

@font-face {
  font-family: 'Karla';
  font-style: 'Italic';
  src: url('assets/fonts/Karla-Italic.ttf') format("truetype-variations");
  font-weight: 1 999;
}

@font-face {
  font-family: 'Futheavy';
  src: url('assets/fonts/futheavy.ttf') format("truetype-variations");
  font-weight: 1 999;
}

@font-face {
  font-family: 'Beckett';
  src: url('assets/fonts/Beckett.ttf') format("truetype-variations");
  font-weight: 1 999;
}

html {
  box-sizing: border-box;
}

html, body {
  font-size: 0.85vw;
}

*, *:before, *:after {
  box-sizing: inherit;
}

body {
  margin: 0;
  padding: 0;
  font-family: 'Karla', sans-serif;
  -webkit-font-smoothing: antialiased;
  color: white;
  overflow: hidden;
}

.version {
  position: absolute;
  right: 0.7rem;
  bottom: 0.3rem;
  color: white;
  font-size: 0.9rem;
  z-index: 9999;
  text-shadow: -1px 1px 0 #000, 1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;
}

.debug-container {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1000;
}

#app {
  width: 100vw;
  height: 100vh;
}

.with-background {
  width: 100vw;
  height: 100vh;

  /* before */
  &:before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    background: url('assets/background.png') no-repeat center center fixed;
    background-size: cover;
    width: 100vw;
    height: 100vh;
  }
}

label, input, select {
  height: 2rem;
  margin: 0;
}

.fade-enter-active {
  transition: all 1s ease-out;
}

.fade-leave-active {
  transition: all 1s ease-in;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>