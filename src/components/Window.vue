<template>
  <div class="window" :class="{ 'window-static': static === true }" v-show="visible" ref="window">
    <div class="window-title" ref="window-title" v-if="title">
      <h1>
        {{ title }}
      </h1>

      <div class="window-top-buttons">
        <button @click="close">
          <img src="../assets/icons/close.svg" @click="exit" alt="Back">
        </button>
      </div>
    </div>
    
    <div class="window-body">
      <slot></slot>
    </div>
  </div>

  <moveable
    v-if="!static"
    :target="getMoveableTarget"
    v-bind:draggable="true"
    v-bind:resizable="true"
    v-bind:edge="true"
    v-bind:hideDefaultLines="true"
    v-bind:linePadding="10"
    v-bind:origin="false"
    ref="moveable"
    @drag="onDrag"
    @dragStart="onDragStart"
    @resize="onResize"
  />
</template>

<script>
import Moveable from "vue3-moveable";

export default {
  name: 'Window',

  components: {
    Moveable
  },

  emits: ["close"],

  computed: {
    moveableComponent() {
      if (this.static) {
        return null;
      }

      return this.$refs.moveable;
    },
  },
  provide() {
    return {
      moveableComponent: this.moveableComponent,
    };
  },

  mounted() {
    if (!this.static) {
      if (this.minWidth > 0 && this.width < this.minWidth) {
        this.$refs.window.style.width = this.minWidth + 'px';
      } else {
        this.$refs.window.style.width = this.width + 'px';
      }

      if (this.height > 0 && this.height < this.minHeight) {
        this.$refs.window.style.height = this.minHeight + 'px';
      } else {
        this.$refs.window.style.height = this.height + 'px';
      }

      this.$refs.window.style.left = this.x + 'px';
      this.$refs.window.style.top = this.y + 'px';
    }
    
    if (this.$refs.moveable)
      this.$refs.moveable.updateRect();
  },

  props: {
    static: {
      type: Boolean,
      default: false
    },
    x: {
      type: Number,
      default: 0
    },
    y: {
      type: Number,
      default: 0
    },
    width: {
      type: Number,
      default: 0
    },
    height: {
      type: Number,
      default: 0
    },
    minWidth: {
      type: Number,
      default: 0
    },
    minHeight: {
      type: Number,
      default: 0
    },
    title: {
      type: String,
      default: ''
    },
    visible: {
      type: Boolean,
      default: true
    }
  },

  watch: {
    x() {
      this.$refs.window.style.left = this.x + 'px';

      if (this.$refs.moveable)
        this.$refs.moveable.updateRect();
    },
    y() {
      this.$refs.window.style.top = this.y + 'px';

      if (this.$refs.moveable)
        this.$refs.moveable.updateRect();
    },
    width() {
      if (this.minWidth > 0 && this.width < this.minWidth) {
        this.$refs.window.style.width = this.minWidth + 'px';
      } else {
        this.$refs.window.style.width = this.width + 'px';
      }

      if (this.$refs.moveable)
        this.$refs.moveable.updateRect();
    },
    height() {
      if (this.minHeight > 0 && this.height < this.minHeight) {
        this.$refs.window.style.height = this.minHeight + 'px';
      } else {
        this.$refs.window.style.height = this.height + 'px';
      }

      if (this.$refs.moveable)
        this.$refs.moveable.updateRect();
    },
    minWidth() {
      if (this.minWidth > 0 && this.width < this.minWidth) {
        this.$props.width = this.minWidth;
      }

      if (this.$refs.moveable)
        this.$refs.moveable.updateRect();
    },
    minHeight() {
      if (this.minHeight > 0 && this.height < this.minHeight) {
        this.$props.height = this.minHeight;
      }

      if (this.$refs.moveable)
        this.$refs.moveable.updateRect();
    }
  },

  methods: {
    onDrag({ transform }) {
      this.$refs.window.style.transform = transform;
    },
    onDragStart(e) {
      if (e.inputEvent.target !== this.$refs['window-title']) {
        e.stop();
      }
    },
    onResize({ width, height, drag }) {
      if (this.minWidth > 0 && width < this.minWidth) {
        width = this.minWidth;
      }

      if (this.minHeight > 0 && height < this.minHeight) {
        height = this.minHeight;
      }

      this.$refs.window.style.width = `${width}px`;
      this.$refs.window.style.height = `${height}px`;
      
      if (drag) {
        this.$refs.window.style.transform = drag.transform;
      }
    },
    close() {
      this.$emit('close');
    },
    getMoveableTarget() {
      return [this.$refs.window];
    },
  },
}
</script>

<style lang="scss" scoped>
  .window {
    position: absolute;
    overflow: hidden;
  }

  .window-static {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 75vw;
    height: 90vh;
    height: calc(90vh - 6rem - 3rem);
  }

  .window-title {
    display: block;
    width: 100%;
    height: 2rem;
    margin: 0;
    padding: 0 0.2rem 0 1.2rem;
    font-size: 0.8rem;
    font-weight: bold;
    background: rgb(21, 29, 38, 0.8);
    border-radius: 0.4rem 0.4rem 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .window-top-buttons {
    button {
      width: 2rem;
      height: 2rem;
      transition: background 0.5s;

      img {
        width: 1rem;
        height: 1rem;
      }
    }

    button:hover {
      background: rgb(21, 29, 38, 1);
      transition: background 0.5s;
    }
  }

  .window-body {
    position: relative;
    width: 100%;
    height: calc(100% - 2rem);
    padding: 0;
    margin: 0;
    background: rgba(30, 44, 59, 0.8);
    border-radius: 0 0 0.4rem 0.4rem;
  }

  ::v-deep .moveable-control {
    opacity: 0;
  }

  button {
    box-shadow: initial;
  }
</style>
