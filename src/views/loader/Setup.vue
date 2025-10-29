<template>
  
</template>

<script>
import Window from '../../components/Window.vue'

export default {
  name: 'LoaderSetup',
  props: {
    game: {
      type: String,
      default: "san-andreas",
    },
  },
  components: {
    Window,
  },
}
</script>

<style lang="scss" scoped>
.container {
  position: relative;
  margin: 0 auto;
  width: 100%;
  height: 100%;
  text-align: center;
  padding-top: 7.5rem;
}

.logo {
  width: 15vw;
  height: auto;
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
  color: #f03030;
}

.vice-city {
  color: #f27dfd;
}

.container {
  position: relative;
}

.window {
  position: relative;
  width: 100%;
}
</style>
