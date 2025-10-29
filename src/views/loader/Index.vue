<template>
  <div class="with-background">
    <div class="container">
      <img src="../../assets/logo.png" class="logo" alt="Sphene logo" />

      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoaderIndex',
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
  max-width: 100%;
}

.logo {
  width: 15vw;
  height: auto;
}

.error {
  color: #f03030;
}

.vice-city {
  color: #f27dfd;
}
</style>
