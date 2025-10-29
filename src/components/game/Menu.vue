<template>
  <div class="menu">
    <h1 class="menu-title">{{ title }}</h1>
    <div class="column-container flex">
      <div v-for="(column, columnIndex) in columns" class="column" :key="columnIndex">
        <ul>
          <li v-for="(item, itemIndex) in column" :key="itemIndex" :class="{ 'column-header': itemIndex === 0, 'active': itemIndex === (activeRow + 1) }">
            {{ itemIndex === 0 ? (item.header ?? '&nbsp;') : ((item.length == 0) ? '&nbsp;' : item) }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Menu',

  computed: {
    
  },

  mounted() {
    this.$el.style.left = this.x + 'px';
    this.$el.style.top = this.y + 'px';

    var columns = this.$el.getElementsByClassName('column');

    for (var i = 0; i < columns.length; i++) {
      if (this.columns[i]) {
        let columnData = this.columns[i][0] ?? {};

        columns[i].style.width = (columnData.width ?? this.width) + 'px';

        columns[i].classList.remove('left-alignment');
        columns[i].classList.remove('right-alignment');

        columns[i].style.textAlign = 'center';

        if ((columnData.alignment ?? this.alignment) === 1) {
          columns[i].classList.add('left-alignment');
          columns[i].style.textAlign = 'left';
        } else if ((columnData.alignment ?? this.alignment) === 2) {
          columns[i].classList.add('right-alignment');
          columns[i].style.textAlign = 'right';
        }
      }
    }

    if (this.background) {
      this.$el.classList.add('has-background');
    }
  },

  watch: {
    x() {
      this.$el.style.left = this.x + 'px';
    },
    y() {
      this.$el.style.top = this.y + 'px';
    },
    width() {
      var columns = this.$el.getElementsByClassName('column');

      for (var i = 0; i < columns.length; i++) {
        if (this.columns[i]) {
          let columnData = this.columns[i][0] ?? {};

          columns[i].style.width = (columnData.width ?? this.width) + 'px';
        }
      }
    },
    background() {
      if (this.background) {
        this.$el.classList.add('has-background');
      } else {
        this.$el.classList.remove('has-background');
      }
    },
    alignment() {
      var columns = this.$el.getElementsByClassName('column');

      for (var i = 0; i < columns.length; i++) {
        if (this.columns[i]) {
          let columnData = this.columns[i][0] ?? {};

          columns[i].classList.remove('left-alignment');
          columns[i].classList.remove('right-alignment');

          columns[i].style.textAlign = 'center';

          if ((columnData.alignment ?? this.alignment) === 1) {
            columns[i].classList.add('left-alignment');
            columns[i].style.textAlign = 'left';
          } else if ((columnData.alignment ?? this.alignment) === 2) {
            columns[i].classList.add('right-alignment');
            columns[i].style.textAlign = 'right';
          }
        }
      }
    },
    columns() {
      var columns = this.$el.getElementsByClassName('column');

      for (var i = 0; i < columns.length; i++) {
        if (this.columns[i]) {
          let columnData = this.columns[i][0] ?? {};

          columns[i].style.width = (columnData.width ?? this.width) + 'px';

          columns[i].classList.remove('left-alignment');
          columns[i].classList.remove('right-alignment');

          columns[i].style.textAlign = 'center';

          if ((columnData.alignment ?? this.alignment) === 1) {
            columns[i].classList.add('left-alignment');
            columns[i].style.textAlign = 'left';
          } else if ((columnData.alignment ?? this.alignment) === 2) {
            columns[i].classList.add('right-alignment');
            columns[i].style.textAlign = 'right';
          }
        }
      }
    }
  },

  props: {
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
    title: {
      type: String,
      default: ''
    },
    background: {
      type: Boolean,
      default: false
    },
    alignment: {
      type: Number,
      default: 1
    },
    columns: {
      type: Array,
      default: () => []
    },
    activeRow: {
      type: Number,
      default: 0
    }
  },
}
</script>

<style lang="scss" scoped>
.menu {
  position: absolute;
  color: #fff;
  font-size: 2rem;
  line-height: 1.5;
  z-index: 100;
  padding: 2rem;

  .menu-title {
    position: absolute;
    top: -2.5rem;
    font-size: 3.5rem;
    font-family: 'Beckett';
    font-weight: bold;
    transform-origin: center left;
    transform: scale(2.05, 1);
    margin: 0;
    text-shadow: -0.1rem -0.1rem 0 #000,  
                 0.1rem -0.1rem 0 #000,
                 -0.1rem 0.1rem 0 #000,
                 0.1rem 0.1rem 0 #000;
  }

  .column-header {
    font-weight: bold;
  }

  li {
    white-space: nowrap;
    text-shadow: 0.15rem 0.15rem 0 #000, 0 0.15rem 0 #000, 0.15rem 0 0 #000;
    transform-origin: center center;
    transform: scale(1.5, 1.2);
  }

  .column.left-alignment li {
    transform-origin: center left;
    text-align: left;
  }

  .column.right-alignment li {
    transform-origin: center right;
  }

  ul {
    width: 100%;
  }

  li:not(.column-header) {
    color: rgb(66, 79, 96);

    &.active {
      color: rgb(151, 178, 215);
    }
  }

  &.has-background {
    background-color: rgba(0, 0, 0, 0.8);
    border: 1px solid #000;
    border-radius: 5px;
  }
}
</style>
