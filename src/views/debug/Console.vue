<template>
  <window 
    title='Console'
    ref="window"
    :width=windowWidth
    :height=windowHeight
    :x=windowX
    :y=windowY
    :minWidth=minWindowWidth
    :minHeight=minWindowHeight
    :visible=visible
  >
    <!-- Rewrite above with flexboxes -->
    <div class="flex flex-col h-full p-2">
      <div class="flex-1 shrink pb-1 h-full">
        <textarea ref="code" class="input-box w-full h-full min-h-11 resize-none" @keydown="onConsoleKeyDown" :disabled="running"></textarea>
      </div>
      
      <div class="relative grow h-fit overflow-y-hidden">
        <div class="flex flex-direction-row justify-between items-center">
          <div class="flex-1 text-sm">
            <span>Output:</span>
          </div>
          <div class="flex-1 text-xs">
            <div class="flex justify-end items-baseline">
              <span class="mr-2" v-if="!running">Press shift + enter to run</span>
              <span class="mr-2" v-else>
                <pulse-loader color="#ffffff" size="0.5rem" v-if="!cancelling"></pulse-loader>
                <bounce-loader color="#ffffff" size="1.4rem" v-if="cancelling"></bounce-loader>
              </span>
              <button class="console-button-play" v-if="!running" @click="runConsoleCode">
                <font-awesome-icon icon="fa-solid fa-play" />
              </button>
              <button class="console-button-stop" v-if="running && !cancelling" @click="stopConsoleCode">
                <font-awesome-icon icon="fa-solid fa-circle-stop" />
              </button>
            </div>
          </div>
        </div>

        <div class="relative text-sm overflow-y-scroll h-full min-h-32">
            <span class="italic text-xs opacity-70" v-if="!output">Output of the console will appear here</span>
            <span v-else-if="error" class="error" style="white-space: pre-wrap;">ERROR: {{ output }}</span>
            <span v-else style="white-space: pre-wrap;">{{ output }}</span>
        </div>
      </div>
    </div>
  </window>
</template>

<script>
import BounceLoader from 'vue-spinner/src/BounceLoader.vue'
import PulseLoader from 'vue-spinner/src/PulseLoader.vue'

import Window from '@/components/Window.vue';

export default {
  name: 'Console',
  components: {
    BounceLoader, PulseLoader, Window,
  },

  beforeMount() {
    document.addEventListener('click', this.onWindowClick);
  },

  beforeUnmount() {
    document.removeEventListener('click', this.onWindowClick);
  },

  computed: {
    windowX() {
      return 10 * (window.innerWidth / 1920);
    },
    windowY() {
      return 50 * (window.innerHeight / 1080);
    },
    windowWidth() {
      return 600 * (window.innerWidth / 1920);
    },
    windowHeight() {
      return 180 * (window.innerHeight / 1080);
    },
    minWindowWidth() {
      return 600 * (window.innerWidth / 1920);
    },
    minWindowHeight() {
      return 180 * (window.innerHeight / 1080);
    },
    parsedOutput() {
      return this.output;
    },
  },
  emits: [
    'element-clicked',
  ],
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      running: false,
      cancelling: false,
      output: false,
      error: false,
    };
  },
  methods: {
    onConsoleKeyDown(event) {
      if (event.shiftKey && event.key === 'Enter') {
        event.preventDefault();
        event.stopImmediatePropagation();

        this.runConsoleCode();
      }
    },
    runConsoleCode() {
      if (!this.running) {
        this.error = false;
        this.output = false;

        Sphene.debug.runConsoleCode(this.$refs.code.value).then((output) => {
          this.output = output;
          this.running = false;
          this.cancelling = false;
          this.error = false;
          this.$refs.code.value = '';
        }).catch((error) => {
          this.output = error;
          this.running = false;
          this.cancelling = false;
          this.error = true;
        });

        this.running = true;

        event.target.blur();
      }
    },
    stopConsoleCode() {
      if (this.running) {
        this.cancelling = true;
        this.error = false;
      }
    },
  },
}
</script>

<style lang="scss" scoped>
  .console-button-play {
    background: #319535;
    height: 1.5rem;
    width: 1.5rem;
  }

  .console-button-stop {
    background: #953131;
    height: 1.5rem;
    width: 1.5rem;
  }

  .error {
    color: #ffc0c0;
  }
</style>