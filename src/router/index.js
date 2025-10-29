import { createRouter, createWebHashHistory } from 'vue-router';

// MTA imports
import Loader from '../views/loader/Index.vue'
import LoaderInfo from '../views/loader/Info.vue'
import LoaderSetup from '../views/loader/Setup.vue'

import Benchmark from '../views/benchmark/Index.vue'
import BenchmarkMenu from '../views/benchmark/Menu.vue'
import BenchmarkLeaderboard from '../views/benchmark/Leaderboard.vue'
import BenchmarkLegacyLeaderboard from '../views/benchmark/LegacyLeaderboard.vue'
import BenchmarkHistory from '../views/benchmark/History.vue'

import Game from '../views/game/Index.vue'
import GameError from '../views/game/Error.vue'

const routes = [
  {
    path: '/loader',
    name: 'Loader',
    component: Loader,
    meta: {
      transition: 'fade'
    },
    children: [
      {
        path: 'info/:game?',
        name: 'LoaderInfo',
        component: LoaderInfo,
        props: true
      },
      {
        path: 'setup',
        name: 'LoaderSetup',
        component: LoaderSetup,
      }
    ],
    props: true
  },
  {
    path: '/game/:game',
    name: 'Game',
    component: Game,
    props: true
  },
  {
    path: '/game/error/:code/:error',
    name: 'GameError',
    component: GameError,
    props: true
  },
  {
    path: '/benchmark',
    name: 'Benchmark',
    component: Benchmark,
    meta: {
      transition: 'fade'
    }
  },
  {
    path: '/benchmark/menu',
    name: 'BenchmarkMenu',
    component: BenchmarkMenu,
    meta: {
      transition: 'fade'
    },
  },
  {
    path: '/benchmark/leaderboard',
    name: 'BenchmarkLeaderboard',
    component: BenchmarkLeaderboard,
  },
  {
    path: '/benchmark/legacy-leaderboard',
    name: 'BenchmarkLegacyLeaderboard',
    component: BenchmarkLegacyLeaderboard,
  },
  {
    path: '/benchmark/history',
    name: 'BenchmarkHistory',
    component: BenchmarkHistory,
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.query.transition) {
    to.meta.transition = to.query.transition;
  }
  next();
});

export default router
