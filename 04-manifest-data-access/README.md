### Accessing Manifest Data Programatically.

UV uses [Manifold](github.com/IIIF-Commons/manifold) to parse IIIF data and provide content state. The Helper object can be accessed from outside UV like so, enabling the surrounding page to be aware of the content and its state.

```js
uv.on("load", function (e) {
  console.log(uv._assignedContentHandler.extension.helper.getCanvases());
});
```