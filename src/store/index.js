import Vuex from 'vuex'

export default Vuex.createStore({
  state: {
    benchmarkRun: false,
  },
  mutations: {
    setBenchmarkRun(state, value) {
      state.benchmarkRun = value
    }
  },
  getters: {
    benchmarkRun: state => state.benchmarkRun,
  },
  actions: {
  },
  modules: {
  }
});
