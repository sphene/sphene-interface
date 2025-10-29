<template>
  <window 
    title='Sphene Log'
    ref="window"
    :width=windowWidth
    :height=windowHeight
    :x=windowX
    :y=windowY
    :minWidth=minWindowWidth
    :minHeight=minWindowHeight
  >
    <div class="flex flex-col log-container h-full">
      <div class="flex gap-x-1.5 p-2 pb-0 w-full justify-end">
        <input class="grow pl-2 pr-2 filter" type="text" v-model="filter" placeholder="Filter" />

        <button class="w-8 h-8 bg-gray-600 pl-2 pr-2" ref="filterBoxButton" :class="{ 'active': showFilterSettings }" @click="toggleFilterSettings">
          <font-awesome-icon icon="fa-solid fa-sliders" />
        </button>

        <div class="absolute mt-10 z-10" ref="filterBox" v-if="showFilterSettings">
          <div class="bg-gray-600 p-2 filter-box">
            <div class="flex flex-col max-h-60 pr-2 gap-x-1.5 overflow-x-none overflow-y-auto">
              <div v-for="(tag, tagIndex) in tags.sort()" class="flex-grow">
                <input class="mr-1" 
                  type="checkbox" 
                  :id="'tag' + tagIndex" 
                  :value="tag" 
                  @change="filterChanged"
                  :checked="tagFilters.includes(tag)"
                />
                <label :for="'tag' + tagIndex">{{ tag.toUpperCase() }}</label>
              </div>

              <div v-if="tags.length === 0" class="flex-grow">
                <label>No tags available</label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ul class="flex gap-x-1.5 p-2 w-full">
        <li class="grow">
          <button @click="setSeverity('all')" :class="{ 'active': severity === 'all' }" 
                  class="w-full h-8 bg-gray-600 pl-2 pr-2">ALL
          </button>
        </li>

        <li class="grow">
          <button @click="setSeverity('debug')" :class="{ 'active': severity === 'debug' }" 
                  class="w-full h-8 bg-cyan-600 pl-2 pr-2">DEBUG
          </button>
        </li>

        <li class="grow">
          <button @click="setSeverity('info')" :class="{ 'active': severity === 'info' }" 
                  class="w-full h-8 bg-green-600 pl-2 pr-2">INFO
          </button>
        </li>

        <li class="grow">
          <button @click="setSeverity('warning')" :class="{ 'active': severity === 'warning' }" 
                  class="w-full h-8 bg-orange-600 pl-2 pr-2">WARNING
          </button>
        </li>

        <li class="grow">
          <button @click="setSeverity('error')" :class="{ 'active': severity === 'error' }" 
                  class="w-full h-8 bg-red-600 pl-2 pr-2">ERROR
          </button>
        </li>
      </ul>

      <ul class="relative pl-1 pb-1 pr-3 log-entries w-full overflow-y-auto break-words">
        <li 
          class="w-full text-cyan-400" v-for="logEntry in filteredLogEntries"
          :class="{
            'text-cyan-400': logEntry.severity == 'debug',
            'text-green-400': logEntry.severity == 'info',
            'text-orange-400': logEntry.severity == 'warning',
            'text-red-400': logEntry.severity == 'error',
          }"
        >
          <span class="font-bold">{{ logEntry.severity.toUpperCase() }} [{{ logEntry.tag.toUpperCase() }}]:</span> {{ logEntry.message }}
        </li>
      </ul>
    </div>
  </window>
</template>

<script>
import Window from '@/components/Window.vue';

export default {
  name: 'Log',
  components: {
    Window,
  },

  beforeMount() {
    document.addEventListener('click', this.onWindowClick);
  },

  beforeUnmount() {
    document.removeEventListener('click', this.onWindowClick);
  },

  computed: {
    windowX() {
      return window.innerWidth - (700 * (window.innerWidth / 1920));
    },
    windowY() {
      return 100 * (window.innerHeight / 1080);
    },
    windowWidth() {
      return 600 * (window.innerWidth / 1920);
    },
    windowHeight() {
      return 900 * (window.innerHeight / 1080);
    },
    minWindowWidth() {
      return 360 * (window.innerWidth / 1920);
    },
    minWindowHeight() {
      return 200 * (window.innerHeight / 1080);
    },
    filteredLogEntries() {
      let entries = (this.logEntries ?? []).filter((logEntry) => {
        if (logEntry.severity !== this.severity && this.severity !== 'all') {
          return false;
        }

        return logEntry.message.toLowerCase().includes(this.filter.toLowerCase());
      });

      if (this.tagFilters.length > 0) {
        entries = entries.filter((logEntry) => {
          return this.tagFilters.some((tagFilter) => {
            return logEntry.tag.toLowerCase().includes(tagFilter.toLowerCase());
          });
        });
      }

      return entries;
    },
  },
  props: {
    logEntries: {
      type: Array,
      default: []
    },
    tags: {
      type: Array,
      default: []
    },
  },
  data() {
    return {
      filter: '',
      tagFilters: [],
      showFilterSettings: false,
      severity: 'all',
    };
  },
  methods: {
    setSeverity(severity) {
      this.severity = severity;
    },
    toggleFilterSettings() {
      this.showFilterSettings = !this.showFilterSettings;
    },
    filterChanged(e) {
      let filter = e.target.value;
      
      if (e.target.checked) {
        this.tagFilters.push(filter);
      } else {
        this.tagFilters = this.tagFilters.filter((tag) => {
          return tag !== filter;
        });
      }
    },
    onWindowClick(e) {
      if (this.showFilterSettings && !this.$refs.filterBox.contains(e.target) && !this.$refs.filterBoxButton.contains(e.target)) {
        this.showFilterSettings = false;
      }
    },
  },
}
</script>

<style lang="scss" scoped>
  .log-entries > li {
    font-size: 0.8rem;
    background: rgba(0, 0, 0, 0.1);
    padding: 0.15rem;
  }

  .log-entries > li:not(:last-child) {
    margin-bottom: 0.2rem;
  }

  .filter {
    max-width: 14rem;
  }

  .filter-box {
    border-radius: 0.4rem;
  }
</style>