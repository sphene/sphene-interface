import Sphene from '../sphene'

export default class UI {
  static testLoadScreen() {
    Sphene.triggerEvent('onLoadStart');

    Sphene.dev.chainEvents('onLoadStateChange', {
      state: 0,
      message: "Preparing data"
    }, 0).then(() => {
      Sphene.triggerEvent('onLoadStateChange', {
        state: 0,
        message: "Preparing data"
      });

      setTimeout(function() {
        var totalFiles = 20;
        var filesDownloaded = 0;

        var bytesDownloaded = 0;
        var bytesTotal = 524288000;

        var fakeScriptDownload = function() {
          bytesDownloaded += 500000;
          filesDownloaded = Math.floor(bytesDownloaded / (bytesTotal / totalFiles)) + 1;

          if (bytesDownloaded > bytesTotal) {
            bytesDownloaded = bytesTotal;
          }

          if (filesDownloaded > totalFiles) {
            filesDownloaded = totalFiles;
          }

          Sphene.triggerEvent('onLoadStateChange', {
            state: 1,
            resourceType: "script",
            currentDownloaded: filesDownloaded,
            totalDownload: totalFiles,
            bytesDownloaded: bytesDownloaded,
            bytesTotal: bytesTotal
          });

          if (bytesDownloaded < bytesTotal) {
            requestAnimationFrame(fakeScriptDownload);
          } else {
            Sphene.triggerEvent('onLoadStateChange', {
              state: 0,
              message: "Loading paths",
            });

            setTimeout(function() {
              Sphene.triggerEvent('onLoadStateChange', {
                state: 0,
                message: "Starting game",
              });

              setTimeout(function() {
                Sphene.triggerEvent('onLoadStateChange', {
                  state: 0,
                  message: "Load finished",
                });

                //document.body.style.backgroundColor = "#b3a656";
              }, 500);
            }, 1000);
          }
        };

        var fakeFileDownload = function() {
          bytesDownloaded += 5000000;
          filesDownloaded = Math.floor(bytesDownloaded / (bytesTotal / totalFiles)) + 1;

          if (bytesDownloaded > bytesTotal) {
            bytesDownloaded = bytesTotal;
          }

          if (filesDownloaded > totalFiles) {
            filesDownloaded = totalFiles;
          }

          Sphene.triggerEvent('onLoadStateChange', {
            state: 1,
            resourceType: "file",
            currentDownloaded: filesDownloaded,
            totalDownload: totalFiles,
            bytesDownloaded: bytesDownloaded,
            bytesTotal: bytesTotal
          });

          if (bytesDownloaded < bytesTotal) {
            requestAnimationFrame(fakeFileDownload);
          } else {
            totalFiles = 250;
            bytesDownloaded = 0;
            bytesTotal = 5468425;

            Sphene.triggerEvent('onLoadStateChange', {
              state: 0,
              message: "Validating files",
            });

            setTimeout(function() {
              requestAnimationFrame(fakeScriptDownload);
            }, 2000);  
          }
        }

        requestAnimationFrame(fakeFileDownload);
      }, 3000);
    });
  }
}
