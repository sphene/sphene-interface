<template>
  <div class="sub-title">
    <div class="sub-title-text" v-html="computedText"></div>
  </div>
</template>

<script>
export default {
  name: 'SubTitle',

  computed: {
    computedText() {
      var escapeText = document.createElement('textarea');
      escapeText.textContent = this.text;

      return escapeText.innerHTML.replace(/<[^>]+>/g, '')
        .replace(/#([A-Fa-f0-9]{6})([^#]+)/g, '<span style="color: #$1;">$2</span>')
        .replace(/#([A-Fa-f0-9]{6})$/g, '')
        .replace(/\n/g, '<br />');
    }
  },

  props: {
    text: {
      type: String,
      default: ''
    }
  },
}
</script>

<style lang="scss" scoped>
  .sub-title {
    position: absolute;
    color: #fff;
    bottom: 1rem;
    text-align: center;
    margin: 0 auto;
    font-size: 1.8rem;
    padding: 0.4rem;
    width: 100%;

    text-shadow: -0.1rem -0.1rem 0 #000,  
                 0.1rem -0.1rem 0 #000,
                 -0.1rem 0.1rem 0 #000,
                 0.1rem 0.1rem 0 #000;
  }

  .sub-title-text {
    margin: 0 auto;
    width: 100rem;
  }
</style>
