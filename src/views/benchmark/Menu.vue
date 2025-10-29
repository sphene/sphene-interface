<template>
  <div class="with-background">
    <div class="benchmark-menu">
      <img src="../../assets/logo.png" class="logo" alt="Sphene logo" />
      
      <div class="benchmark-setup">
        <p>
          During the benchmarking process information about your system and the benchmark results will be collected and sent to the Sphene team. 
          This information will be used to optimize Sphene. Your IP address and serial will not be collected. Your client generates a hash from your serial that is used to request your benchmark history and cannot be reversed by us.
        </p>

        <p>
          Don't agree with this? You can disconnect from the server at any time before the benchmarking process ends.
        </p>

        <div class="button-row" v-if="!benchmarkRun">
          <button class="button benchmark-start-btn" :disabled="buttonPressed" @click="startBenchmark">Start benchmark</button>
        </div>

        <div class="button-row">
          <button class="button benchmark-history-btn" :disabled="buttonPressed" @click="showHistory">Benchmark history</button>
          <button class="button benchmark-leaderboard-btn" :disabled="buttonPressed" @click="showLeaderboard">Leaderboard</button>
          <button class="button benchmark-leaderboard-btn" :disabled="buttonPressed" @click="showLegacyLeaderboard">Legacy Leaderboard</button>
        </div>

        <div class="button-row">
          <button class="button benchmark-quit-btn" :disabled="buttonPressed" @click="quit">Quit</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'Benchmark Menu',
  data() {
    return {
      buttonPressed: false
    }
  },
  computed: {
    ...mapGetters({
      benchmarkRun: 'benchmarkRun'
    })
  },
  methods: {
    startBenchmark() {
      this.buttonPressed = true;
      Sphene.startBenchmark();
    },
    showHistory() {
      this.buttonPressed = true;
      this.$router.push({name: 'BenchmarkHistory', params: {}});
    },
    showLeaderboard() {
      this.buttonPressed = true;
      this.$router.push({name: 'BenchmarkLeaderboard', params: {}});
    },
    showLegacyLeaderboard() {
      this.buttonPressed = true;
      this.$router.push({name: 'BenchmarkLegacyLeaderboard', params: {}});
    },
    quit() {
      this.buttonPressed = true;
      Sphene.quit();
    },
  },
}
</script>

<style lang="scss" scoped>
p {
  margin: 0 auto;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  width: 80%;
}

/* Style buttons */
.button {
  background-color: #4CAF50;
  border: none;
  color: white;
  padding: 0.6rem 1.3rem;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 0.8rem;
  margin: 0.3rem 0.25rem;
  cursor: pointer;
  min-width: 10rem;

  &:disabled {
    background-color: #8BC34A !important;
  }
}

.button-row:first-of-type {
  margin-top: 3rem;
}

.benchmark-start-btn {
  background-color: #4CAF50;

  &:hover {
    background-color: #45a049;
  }

  &:disabled {
    background-color: #8BC34A !important;
  }
}

.benchmark-history-btn {
  background-color: #008CBA;

  &:hover {
    background-color: #0077b3;
  }

  &:disabled {
    background-color: #00ACC1 !important;
  }
}

.benchmark-leaderboard-btn {
  background-color: #008CBA;

  &:hover {
    background-color: #0077b3;
  }

  &:disabled {
    background-color: #00ACC1 !important;
  }
}

.benchmark-quit-btn {
  background-color: #f44336;

  &:hover {
    background-color: #da190b;
  }

  &:disabled {
    background-color: #e57373 !important;
  }
}

.benchmark-menu {
  position: relative;
  margin: 0 auto;
  width: 100%;
  height: 100%;
  text-align: center;
  padding-top: 7.5rem;
}

.benchmark-setup {
  margin-top: 5rem;
}

.logo {
  width: 15vw;
  height: auto;
  opacity: 1;
  transition: opacity 1s ease-in;
}
</style>
