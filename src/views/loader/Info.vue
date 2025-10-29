<template>
  <div class="information">
    <div class="w-full">
      <template v-if="state == 0">
        <span :class="game">{{ message }}<span class="loading-ellipsis"></span></span>
      </template>

      <template v-if="state == 1">
        <div class="flex flex-row flex-auto w-full">
          <span :class="game" v-if="totalDownload > 0">Downloading {{ resourceType }} {{ currentDownloaded }} of {{ totalDownload }}<span class="loading-ellipsis"></span></span>
          <span :class="game" v-if="totalDownload == 0">Downloading {{ resourceType }}<span class="loading-ellipsis"></span></span>

          <span class="ml-auto" :class="game">{{ formattedBytesDownloaded }} of {{ formattedBytesTotal }}</span>
        </div>

        <div class="progress-bar">
          <LvProgressBar color="#0288d1" :showValue="false" :value="progress" />
        </div>
      </template>

      <template v-if="state == 2">
        <span class="error">{{ message }}</span>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoaderInfo',
  beforeMount() {
    Sphene.registerEvent('onLoadStateChange', this.onLoadStateChange);
  },
  beforeUnmount() {
    Sphene.unregisterEvent('onLoadStateChange', this.onLoadStateChange);
  },
  data: () => ({
    state: -1,
    message: "Preparing",
    resourceType: "file",
    currentDownloaded: 0,
    totalDownload: 0,
    bytesDownloaded: 0,
    bytesTotal: 0,
  }),
  props: {
    game: {
      type: String,
      default: "san-andreas",
    },
  },
  methods: {
    onLoadStateChange(options) {
      for (let key in options) {
        if (options.hasOwnProperty(key)) {
          this[key] = options[key];
        }
      }
    },
  },
  computed: {
    formattedBytesDownloaded() {
      return this.bytesDownloaded > 1024 * 1024 * 1024
        ? (this.bytesDownloaded / 1024 / 1024 / 1024).toFixed(2) + " GB"
        : this.bytesDownloaded > 1024 * 1024
          ? (this.bytesDownloaded / 1024 / 1024).toFixed(2) + " MB"
          : this.bytesDownloaded > 1024
            ? (this.bytesDownloaded / 1024).toFixed(2) + " KB"
            : this.bytesDownloaded + " B";
    },
    formattedBytesTotal() {
      return this.bytesTotal > 1024 * 1024 * 1024
        ? (this.bytesTotal / 1024 / 1024 / 1024).toFixed(2) + " GB"
        : this.bytesTotal > 1024 * 1024
          ? (this.bytesTotal / 1024 / 1024).toFixed(2) + " MB"
          : this.bytesTotal > 1024
            ? (this.bytesTotal / 1024).toFixed(2) + " KB"
            : this.bytesTotal + " B";
    },
    progress() {
      return this.bytesDownloaded / this.bytesTotal * 100;
    },
  },
}
</script>

<style lang="scss" scoped>
.information {
  position: absolute;
  text-align: left;
  left: 0;
  bottom: 0;
  padding: 0;
  padding-left: 6rem;
  padding-right: 6rem;
  height: 10rem;
  width: 100%;
  //width: calc(100% - 12rem);
  font-weight: bold;
  margin: 0;
  display: flex;
  align-items: center;

  font-size: 1.5rem;
  background: rgba(0, 0, 0, 0.2);
}

div {
  margin: 0;
  padding: 0;
}

.progress-bar {
  width: 100%;

  .lv-progressbar {
    width: 100%;
    height: 1rem;
    margin-top: 0.2rem;
  }
}

.error {
  color: #f96c6c;
}

.loading-ellipsis::after {
  position: absolute;
  display: inline-block;
  animation: dotty steps(1, end) 3s infinite;
  content: '';
}

:deep(.lv-progressbar--determinate .lv-progressbar__value--animate) {
  transition: width 0.1s ease-in-out !important;
}

@keyframes dotty {
    0%   { content: ''; }
    25%  { content: '.'; }
    50%  { content: '..'; }
    75%  { content: '...'; }
    100% { content: ''; }
}
</style>
