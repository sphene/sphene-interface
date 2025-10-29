<template>
  <div class="with-background">
    <div class="container">
      <div class="center">
        <h1>Oh no! Sphene has encountered an issue.</h1>

        <p class="mt-6">
          Unfortunately an error has occurred, which Sphene could not recover from. To prevent further issues Sphene had to stop.
        </p>

        <p class="font-bold mt-6">
          The following error has occurred:
        </p>

        <div class="error-box w-full">
          <h1 class="pb-1">{{ code }}</h1>
          <p class="text-xs">{{ error }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GameError',
  props: {
    code: {
      type: String,
      default: "UNKNOWN_EXCEPTION",
    },
    error: {
      type: String,
      default: "",
    },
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
  padding-top: 0;
  max-width: 100%;
}

.with-background {
  /* filter background to have a red tint */
  background: rgba(240, 48, 48, 0.3);
}

.center {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin: 0 auto;
  height: 100%;
  width: 50%;
}

.error-box {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(240, 48, 48, 0.8);
  border-radius: 4px;
  padding: 1rem;
  margin-top: 1rem;
  white-space: pre-wrap;

  h1 {
    font-size: 1.1rem;
  }
}

h1 {
  font-size: 2rem;
}
</style>
