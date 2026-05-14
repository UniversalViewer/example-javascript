# Configuration Examples

Universal Viewer is highly configurable. A full list of config options can be found in the manual: https://github.com/UniversalViewer/universalviewer/blob/dev/manual/CONFIG.md

This directly demonstrates two ways of setting custom config.

## config-inline.html

You can supply an inline json object like so:

```js
      uv.on("configure", function ({ config, cb }) {
        cb({
          options: { footerPanelEnabled: true }
        });
      });
```

## config-external.html

or load an external config json served elsewhere (here we use the uv-config.json file):

```js
      uv.on("configure", function ({ config, cb }) {
        cb(
          new Promise(function (resolve) {
            fetch("uv-config.json").then(function (response) {
              resolve(response.json());
            });
          })
        );
      });
```

If serving your own UV build, you can also configure it before the build stage.