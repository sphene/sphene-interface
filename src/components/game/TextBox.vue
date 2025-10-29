<template>
  <div class="text-box">
    <div class="text-box-text" v-html="computedText"></div>
  </div>
</template>

<script>
export default {
  name: 'TextBox',

  computed: {
    computedText() {
      var escapeText = document.createElement('textarea');
      escapeText.textContent = this.text;

      return escapeText.innerHTML.replace(/<[^>]+>/g, '').replace(/#([A-Fa-f0-9]{6})([A-Za-z ]+)/g, '<span style="color: #$1;">$2</span>')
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
  .text-box {
    position: absolute;
    background: rgba(0, 0, 0, 0.8);
    color: #fff;
    left: 1rem;
    top: 1rem;
    font-size: 2rem;
    padding: 0.4rem;
    max-width: 30rem;
  }
</style>
