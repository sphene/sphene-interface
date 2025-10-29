<template>
  <div>
    <nav class="sticky top-0 z-50 bg-gray-900">
      <div class="container px-4">
        <div class="flex justify-between h-8">
          <div class="flex items-center">
            <div class="hidden md:block">
              <ul class="flex menu-item">
                <li v-for="(menu, index) in menus" :key="index" class="relative">
                  <a
                    href="#"
                    class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                    :class="{ 'disabled': menu.disabled?.bind(this)() }"
                    @click.prevent="handleClick(menu)"
                    @mouseenter="handleMouseEnter(menu)"
                  >
                    <span v-if="menu.isActive != undefined">
                      {{ menu.isActive.bind(this)() ? (menu.label.active ?? '') : (menu.label.inactive ?? '') }}
                    </span>

                    <span v-else>
                      {{ menu.label }}
                    </span>
                  </a>
                  <template v-if="menu.children">
                    <ul
                      v-show="menu.showChildren"
                      class="absolute w-max top-full left-0 bg-gray-900 rounded-md shadow-lg py-1 dropdown-menu"
                    >
                      <li v-for="(childMenu, childIndex) in menu.children" :key="childIndex" class="relative">
                        <a
                          :href="childMenu.link"
                          class="block w-full px-4 py-2 text-sm text-gray-300 hover:text-white"
                          :class="{ 'disabled': childMenu.disabled?.bind(this)() }"
                          @click.prevent="handleClick(childMenu)"
                          @mouseenter="handleMouseEnter(childMenu)"
                        >
                          <span v-if="childMenu.isActive != undefined">
                            {{ childMenu.isActive.bind(this)() ? (childMenu.label.active ?? '') : (childMenu.label.inactive ?? '') }}
                          </span>

                          <span v-else>
                            {{ childMenu.label }}
                          </span>

                          <svg v-if="hasSubmenu(childMenu)" class="inline-block ml-1 w-2 h-2" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                            <path d="M8.231 90c-2.928 0-5.747-1.613-7.153-4.407-1.985-3.946-0.395-8.755 3.552-10.741L63.974 45 4.629 15.148c-3.946-1.985-5.036-6.794-1.078-10.741 2.985-2.946 7.791-1.332 9.778 1.616L85.37 37.853c2.701 1.359 4.405 4.123 4.405 7.147s-1.704 5.788-4.405 7.146L11.82 89.144C10.666 89.724 9.439 90 8.231 90z" />
                          </svg>
                        </a>
                        <template v-if="childMenu.children">
                          <ul
                            v-show="childMenu.showChildren"
                            class="absolute w-max top-0 left-full bg-gray-900 rounded-md shadow-lg py-1 dropdown-submenu"
                          >
                            <li v-for="(subMenu, subIndex) in childMenu.children" :key="subIndex">
                              <a
                                href="#"
                                class="block px-4 py-2 text-sm text-gray-300 hover:text-white"
                                :class="{ 'disabled': subMenu.disabled?.bind(this)() }"
                                @click.prevent="handleClick(subMenu)"
                              >
                                <span v-if="subMenu.isActive != undefined">
                                  {{ subMenu.isActive.bind(this)() ? (subMenu.label.active ?? '') : (subMenu.label.inactive ?? '') }}
                                </span>

                                <span v-else>
                                  {{ subMenu.label }}
                                </span>
                              </a>
                            </li>
                          </ul>
                        </template>
                      </li>
                    </ul>
                  </template>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <log 
      v-if="windows.log"
      ref="log"
      :logEntries="log.entries"
      :tags="log.tags"
      @close="windows.log = false"
    />

    <debugger
      v-if="windows.debugger"
      ref="debugger"
      @close="windows.debugger = false"
      @element-clicked="handleElementClicked"
    />

    <console
      :visible="windows.console"
      ref="console"
      @close="windows.console = false"
    />

    <element
      :visible="windows.element && selectedElement"
      :element="selectedElement"
      @close="windows.element = false; selectedElement = false"
    />

    <div class="status-icons">
      <ul>
        <li v-if="recording" class="status-icon"><font-awesome-icon icon="fa-solid fa-record-vinyl" /></li>
        <li v-if="paused" class="status-icon"><font-awesome-icon icon="fa-solid fa-pause" /></li>
      </ul>
    </div>
  </div>
</template>

<script>
import Console from './Console.vue';
import Log from './Log.vue';

export default {
  name: 'Debug',
  components: {
    Console,
    Log,
  },
  beforeMount() {
    Sphene.registerEvent('onDebugAddLogEntry', this.onDebugAddLogEntry);
    Sphene.registerEvent('onDebugStatusUpdate', this.onDebugStatusUpdate);

    document.addEventListener('click', this.handleOutsideClick);
  },
  beforeUnmount() {
    Sphene.unregisterEvent('onDebugAddLogEntry', this.onDebugAddLogEntry);
    Sphene.unregisterEvent('onDebugStatusUpdate', this.onDebugStatusUpdate);

    document.removeEventListener('click', this.handleOutsideClick);
  },
  data: () => ({
    menus: [
      {
        label: 'UI Debugger',
        children: [
          {
            label: "General",
            children: [
              {
                label: "Loading screen",
                method: function() {
                  this.disableUIDebugger = true;

                  this.$router.push({
                    name: 'LoaderInfo', 
                    params: {
                      game: 'san-andreas',
                    },
                    query: {
                      transition: 'none'
                    }
                  }).then(() => {
                    /**
                     * Add 5 each 100ms until 100
                     */
                    let currentDownloaded = 0;
                    
                    const interval = setInterval(() => {
                      currentDownloaded += 5;

                      Sphene.triggerEvent('onLoadStateChange', {
                        state: 1,
                        message: "Loading screen test",
                        resourceType: "file",
                        currentDownloaded: currentDownloaded,
                        totalDownload: 100,
                        bytesDownloaded: currentDownloaded,
                        bytesTotal: 100,
                      });

                      if (currentDownloaded >= 100) {
                        clearInterval(interval);

                        this.disableUIDebugger = false;
                      }
                    }, 100);
                  })
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'LoaderInfo';
                }
              },
              {
                label: "Game screen",
                method: function() {
                  this.$router.push({name: 'Game', params: {game: 'san-andreas'}}).then(() => {
                    this.disableUIDebugger = true;

                    this.$nextTick(() => {
                      this.disableUIDebugger = false;
                    });
                  });
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'Game' || this.$route.name === undefined;
                }
              },
              {
                label: "Game Error screen",
                method: function() {
                  this.$router.push({name: 'GameError', params: {
                    code: 'UNKNOWN_CODING_EXCEPTION', 
                    error: 'not enough memory'
                  }}).then(() => {
                    this.disableUIDebugger = true;

                    this.$nextTick(() => {
                      this.disableUIDebugger = false;
                    });
                  });
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'GameError';
                }
              }
            ]
          },
          {
            label: "Benchmark",
            children: [
              {
                label: "Menu",
                method: function() {
                  this.$router.push({
                    name: 'BenchmarkMenu',
                    query: {
                      transition: 'none'
                    }
                  }).then(() => {
                    this.disableUIDebugger = true;

                    this.$nextTick(() => {
                      this.disableUIDebugger = false;
                    });
                  });
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'BenchmarkMenu';
                }
              },
              {
                label: "History",
                method: function() {
                  this.$router.push({
                    name: 'BenchmarkHistory',
                    query: {
                      transition: 'none'
                    }
                  }).then(() => {
                    this.disableUIDebugger = true;

                    this.$nextTick(() => {
                      this.disableUIDebugger = false;
                    });
                  });
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'BenchmarkHistory';
                }
              },
              {
                label: "Leaderboard",
                method: function() {
                  this.$router.push({
                    name: 'BenchmarkLeaderboard',
                    query: {
                      transition: 'none'
                    }
                  }).then(() => {
                    this.disableUIDebugger = true;

                    this.$nextTick(() => {
                      this.disableUIDebugger = false;
                    });
                  });
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'BenchmarkLeaderboard';
                }
              },
              {
                label: "Legacy leaderboard",
                method: function() {
                  this.$router.push({
                    name: 'BenchmarkLegacyLeaderboard',
                    query: {
                      transition: 'none'
                    }
                  }).then(() => {
                    this.disableUIDebugger = true;

                    this.$nextTick(() => {
                      this.disableUIDebugger = false;
                    });
                  });
                },
                disabled: function() {
                  return this.disableUIDebugger || this.$route.name === 'BenchmarkLegacyLeaderboard';
                }
              }
            ]
          }
        ]
      },
      {
        label: 'Runtime',
        children: [
          {
            label: "Pause"
          },
          {
            label: "Reset"
          }
        ]
      },
      {
        label: 'Debugger',
        children: [
          {
            'label': 'Start recording',
            'method': function() {
              Sphene.debug.startRecording();
            }
          },
          {
            'label': {
              'active': 'Hide console',
              'inactive': 'Show console'
            },
            'isActive': function() {
              return this.windows.console;
            },
            'method': function() {
              this.windows.console = !this.windows.console;
            }
          },
        ]
      },
      {
        'label': 'Views',
        'children': [
          {
            'label': 'Log',
            'method': function() {
              this.windows.log = true;
            }
          }
        ]	
      }
    ],
    menuActive: false,
    windows: {
      log: false,
      debugger: false,
      console: false,
      element: false,
    },
    log: {
      entries: [],
      tags: []
    },
    recording: false,
    paused: false,
    selectedElement: false,
    disableUIDebugger: false,
  }),
  methods: {
    handleMouseEnter(menu) {
      if (!this.menuActive) {
        return;
      }

      this.menus.forEach((m) => {
        if (m.children) {
          m.children.forEach((child) => {
            child.showChildren = false;
          });
        }
      });

      const parent = this.menus.find((m) => m.children && m.children.includes(menu));

      if (parent) {
        parent.showChildren = true;
      }

      if (menu.children) {
        menu.showChildren = false;
        this.handleClick(menu);
      }
    },
    handleClick(menu) {
      this.menuActive = true;

      if (menu.children) {
        menu.showChildren = !menu.showChildren;

        if (!menu.showChildren) {
          menu.children.forEach((child) => {
            child.showChildren = false;
          });
        }
      }

      this.menus.forEach((m) => {
        if (m !== menu && m.children) {
          m.showChildren = false;

          m.children.forEach((child) => {
            if (child !== menu && child.children) {
              child.showChildren = false;
            }
          });
        }
      });

      const parent = this.menus.find((m) => m.children && m.children.includes(menu));

      if (parent) {
        parent.showChildren = true;
      }

      if (menu.method) {
        menu.method.bind(this)();

        this.menuActive = false;

        this.menus.forEach((menu) => {
          menu.showChildren = false;

          if (menu.children) {
            menu.children.forEach((child) => {
              child.showChildren = false;
            });
          }
        });
      }
    },

    handleOutsideClick(event) {
      const isOutside = !event.target.closest('.menu-item');

      if (isOutside) {
        this.menuActive = false;

        this.menus.forEach((menu) => {
          menu.showChildren = false;

          if (menu.children) {
            menu.children.forEach((child) => {
              child.showChildren = false;
            });
          }
        });
      }
    },

    hasSubmenu(menu) {
      return menu.children && menu.children.length > 0;
    },

    handleElementClicked(element) {
      this.windows.element = true;
      this.selectedElement = element;
    },

    onDebugAddLogEntry(severity, tag, message) {
      this.log.entries.unshift({
        severity: severity.toLowerCase(),
        tag: tag.toLowerCase(),
        message: message,
      });

      if (!this.log.tags.includes(tag.toLowerCase())) {
        this.log.tags.push(tag.toLowerCase());
      }

      if (this.log.entries.length > 5000) {
        this.log.entries.splice(5000, this.log.entries.length - 5000);
      }
    },

    onDebugStatusUpdate(statuses) {
      this.recording = statuses.recording ?? this.recording;
      this.paused = statuses.paused ?? this.paused;
    },
  }
}
</script>

<style lang="scss" scoped>
  nav {
    cursor: pointer;

    a:hover {
      background-color: rgba(255, 255, 255, 0.05);
    }

    .relative {
      position: relative;

      .dropdown-submenu {
        background-color: rgb(26, 32, 44);
        border-radius: 0.25rem;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        z-index: 100;

        ul {
          li {
            a {
              display: block;
              padding: 0.5rem 1rem;
              color: #cbd5e0;
              font-size: 0.875rem;
              font-weight: 400;
              text-decoration: none;

              &:hover {
                background-color: #2d3748;
              }
            }
          }
        }
      }

      a.disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    }
  }

  .status-icons {
    display: flex;
    justify-content: flex-end;
    padding: 0.5rem;

    ul {
      display: flex;
      list-style: none;
      padding: 0;
      margin: 0;

      .status-icon {
        margin-right: 0.5rem;
        background: rgb(26, 32, 44);
        width: 2rem;
        height: 2rem;

        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
  }
</style>