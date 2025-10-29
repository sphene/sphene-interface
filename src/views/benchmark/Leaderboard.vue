<template>
  <div class="with-background">
    <div class="benchmark-leaderboard">
      <h1>Leaderboard</h1>

      <div class="flex leaderboard-container">
        <div class="sidebar overflow-y-scroll flex-none mb-0 self-end">
          <ul>
            <li class="back-nav-item" @click="menu">Menu</li>
            <li :class="{ 'active': selected == 'overall' }" @click="select('overall')">Overall</li>
            <li :class="{ 'active': selected == 'idleInstructions' }" @click="select('idleInstructions')">Idle instructions benchmark</li>
            <li :class="{ 'active': selected == 'scmInstructions' }" @click="select('scmInstructions')">SCM instructions benchmark</li>
            <li :class="{ 'active': selected == 'copScene' }" @click="select('copScene')">Cop scene benchmark</li>
            <li :class="{ 'active': selected == 'vehicleCarrec' }" @click="select('vehicleCarrec')">Vehicle carrec benchmark</li>
            <li :class="{ 'active': selected == '10Threads' }" @click="select('10Threads')">10 threads benchmark</li>
            <li :class="{ 'active': selected == '50Threads' }" @click="select('50Threads')">50 threads benchmark</li>
            <li :class="{ 'active': selected == '100Threads' }" @click="select('100Threads')">100 threads benchmark</li>
            <li :class="{ 'active': selected == 'kickstartStadium' }" @click="select('kickstartStadium')">Kickstart stadium benchmark</li>
            <li :class="{ 'active': selected == 'vehicleLoad1' }" @click="select('vehicleLoad1')">Vehicle load benchmark 1</li>
            <li :class="{ 'active': selected == 'vehicleLoad2' }" @click="select('vehicleLoad2')">Vehicle load benchmark 2</li>
            <li :class="{ 'active': selected == 'actorLoad1' }" @click="select('actorLoad1')">Ped load benchmark 1</li>
            <li :class="{ 'active': selected == 'actorLoad2' }" @click="select('actorLoad2')">Ped load benchmark 2</li>
            <li :class="{ 'active': selected == 'vehiclePath1' }" @click="select('vehiclePath1')">Vehicle path benchmark 1</li>
            <li :class="{ 'active': selected == 'vehiclePath2' }" @click="select('vehiclePath2')">Vehicle path benchmark 2</li>
          </ul>
        </div>

        <div class="leaderboard-table flex-1">
          <table class="text-left w-full">
            <thead class="flex text-white w-full">
              <tr class="flex w-full">
                <th class="p-2 w-1/2">Position</th>
                <th class="p-2 w-1/3">Score</th>
                <th class="p-2 w-1/3">Date</th>
                <th class="p-2 w-1/2">Benchmark Version</th>
              </tr>
            </thead>

            <tbody class="flex flex-col items-start justify-start overflow-y-scroll w-full" v-if="loading == false && leaderboard.length > 0">
              <tr class="flex w-full" :class="{ 'self': item.self == true }" v-for="(item, index) in leaderboard" :key="index">
                <td class="p-2 w-1/2">{{ item.position }}</td>
                <td class="p-2 w-1/3">{{ item.score.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }}</td>
                <td class="p-2 w-1/3">{{ item.date }}</td>
                <td class="p-2 w-1/2">{{ item.version }}</td>
              </tr>
            </tbody>

            <tbody class="flex flex-col items-center overflow-y-scroll w-full" v-if="loading == false && leaderboard.length == 0">
              <span class="pt-5">No data to show.</span>
            </tbody>

            <tbody class="flex flex-col items-center overflow-y-scroll w-full" v-if="loading == true">
              <span class="pt-5">Loading data<span class="loading-ellipsis"></span></span>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Leaderboard',
  beforeMount() {
    this.select('overall');
  },
  data: () => ({
    loading: true,
    selected: '',
    leaderboard: [],
  }),
  methods: {
    menu() {
      this.$router.push({name: 'BenchmarkMenu', params: {}});
    },
    select(type) {
      if (this.selected != type) {
        this.selected = type;
        this.loading = true;
        Sphene.fetchBenchmarkLeaderboard(type).then((data) => {
          this.leaderboard = data;
          this.loading = false;
        });
      }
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

.benchmark-leaderboard > h1 {
  font-size: 3rem;
  font-weight: bold;
  text-align: center;
  margin-top: 2rem;
}

.sidebar {
  background-color: rgba(4, 19, 87, 0.4);
  height: 70vh;
  overflow-y: auto;

  li {
    padding-left: 1rem;
    padding-right: 1rem;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
    cursor: pointer;

    background-color: rgba(16, 31, 99, 0.4);

    &:hover {
      background-color: rgba(16, 31, 99, 0.8);
    }

    &.active {
      background-color: rgba(16, 31, 99, 0.8);
    }
  }

  .back-nav-item {
    margin-bottom: 1rem;
    background-color: rgba(244, 67, 54, 0.6);

    &:hover {
      background-color: rgba(218, 25, 11, 0.8);
    }
  }
}

.benchmark-leaderboard {
  position: relative;
  margin: 0 auto;
  width: 100%;
  height: 100%;
}

.leaderboard-container {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 70vw;
  height: auto;
  transform: translate(-50%, -50%);
}

table {
  margin: 0 auto;
  border-collapse: collapse;
  border-spacing: 0;
}

tbody {
  height: 70vh;

  &>.self {
    background-color: rgb(255,165,0) !important;
  }
}

thead {
  background-color: rgba(4, 19, 87);
}

tbody > tr:nth-child(even) {
  background: rgba(3, 21, 54, 0.1);
}

tbody > tr:nth-child(odd) {
  background: rgba(3, 21, 54, 0.2);
}

::-webkit-scrollbar {
  width: 0.3rem;
}

::-webkit-scrollbar-track {
  background: rgb(16, 45, 97, 0.2);
}

::-webkit-scrollbar-thumb {
  background: rgb(3, 21, 54, 0.4);
}

::-webkit-scrollbar-thumb:hover {
  background: rgb(3, 21, 54, 1);
}

.loading-ellipsis::after {
  position: absolute;
  display: inline-block;
  animation: dotty steps(1, end) 3s infinite;
  content: '';
}

@keyframes dotty {
    0%   { content: ''; }
    25%  { content: '.'; }
    50%  { content: '..'; }
    75%  { content: '...'; }
    100% { content: ''; }
}
</style>
