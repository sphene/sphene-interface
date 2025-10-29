<template>
  <div class="container">
    <TextBox v-if="textBox.length > 0" :text="textBox" :class="{ fade: textBoxFade }" />
    <SubTitle v-if="subTitle.length > 0" :text="subTitle" />

    <Menu v-for="(menu, id) in menus"
      :key="id" 
      :x="menu.x" 
      :y="menu.y" 
      :width="menu.width" 
      :title="menu.title"
      :background="menu.background"
      :alignment="menu.alignment"
      :activeRow="menu.activeRow"
      :columns="menu.columns"
    />
  </div>
</template>

<script>
import TextBox from '../../components/game/TextBox.vue'
import SubTitle from '../../components/game/SubTitle.vue'
import Menu from '../../components/game/Menu.vue'

export default {
  name: 'Game',
  beforeMount() {
    Sphene.registerEvent('onDisplayTextBox', this.onDisplayTextBox);
    Sphene.registerEvent('onRemoveTextBox', this.onRemoveTextBox);
    Sphene.registerEvent('onCreateMenu', this.onCreateMenu);
    Sphene.registerEvent('onDestroyMenu', this.onDestroyMenu);
    Sphene.registerEvent('onMenuUpdateColumns', this.onMenuUpdateColumns);
    Sphene.registerEvent('onMenuSetActiveRow', this.onMenuSetActiveRow);

    Sphene.registerEvent('onDisplaySubTitle', this.onDisplaySubTitle);
    Sphene.registerEvent('onRemoveSubTitle', this.onRemoveSubTitle);
  },
  mounted() {
    window.addEventListener("resize", this.onResize);
  },
  components: {
    TextBox,
    SubTitle,
    Menu,
  },
  props: {
    game: {
      type: String,
      default: "san-andreas",
    },
  },
  data() {
    return {
      textBox: '',
      textBoxFade: false,
      textBoxFadeTimeout: null,
      subTitle: '',
      menus: {},
    };
  },
  methods: {
    onDisplayTextBox(text) {
      this.textBox = text;
      this.textBoxFade = false;
      
      if (this.textBoxFadeTimeout !== null) {
        clearTimeout(this.textBoxFadeTimeout);
      }
    },

    onRemoveTextBox(withFade) {
      this.textBoxFade = (withFade === true);

      this.textBoxFadeTimeout = setTimeout(() => {
        this.textBox = '';
        this.textBoxFadeTimeout = null;
      }, (withFade) ? 500 : 0);
    },

    onDisplaySubTitle(text) {
      this.subTitle = text;
    },

    onRemoveSubTitle() {
      this.subTitle = '';
    },

    onCreateMenu(id, title, x, y, width, columns, background, alignment) {
      var originalX = x;
      var originalY = y;
      var originalWidth = width;

      x *= (window.innerWidth / 640);
      y *= (window.innerHeight / 480);
      width *= (window.innerWidth / 640);

      var columnItems = [];

      for (var i = 0; i < columns; i++) {
        columnItems.push([]);
      }

      this.menus[id] = {
        x: x,
        y: y,
        width: width,
        title: title,
        background: background,
        alignment: alignment,
        columns: columnItems,
        activeRow: 0,
        originalX: originalX,
        originalY: originalY,
        originalWidth: originalWidth,
      };
    },

    onDestroyMenu(id) {
      if (this.menus[id] !== undefined) {
        delete this.menus[id];
      }
    },

    onMenuSetActiveRow(id, row) {
      if (this.menus[id] !== undefined) {
        this.menus[id].activeRow = row;
      }
    },

    onMenuUpdateColumns(id, columns) {
      if (this.menus[id] !== undefined) {
        for (var i = 0; i < columns.length; i++) {
          if (columns[i][0].width !== undefined) {
            columns[i][0].originalWidth = columns[i][0].width;
            columns[i][0].width *= (window.innerWidth / 640);
          }
        }

        this.menus[id].columns = columns;
      }
    },

    onResize() {
      for (var id in this.menus) {
        var menu = this.menus[id];

        for (var i = 0; i < menu.columns.length; i++) {
          if (menu.columns[i][0].width !== undefined) {
            menu.columns[i][0].width = menu.columns[i][0].originalWidth * (window.innerWidth / 640);
          }
        }

        menu.x = menu.originalX * (window.innerWidth / 640);
        menu.y = menu.originalY * (window.innerHeight / 480);
        menu.width = menu.originalWidth * (window.innerWidth / 640);
      }
    },
  },
}
</script>

<style lang="scss" scoped>
  .container {
    font-family: 'futheavy';
  }

  .fade {
    opacity: 0;
    transition: opacity 0.5s;
  }
</style>