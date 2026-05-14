# URL Adapter Examples

The URL adapter binds the content and state to the browser URL, allowing manifests and other parameters to be supplied in the URL.

`IIIFURLAdapter` synchronises viewer state with the URL. The URL updates automatically with user interaction. Sharing or bookmarking the URL will restore the viewer to exactly that state.

The URL parameters available are:

| Parameter | Description |
|-----------|-------------|
| `c` | Collection index |
| `m` | Manifest index |
| `cv` | Canvas index |
| `r` | Rotation |
| `rid` | Range ID |
| `xywh` | Target |

## index.html

The simplest setup calls `bindTo`, which handles all events automatically:

```js
var urlAdapter = new UV.IIIFURLAdapter();

const data = urlAdapter.getInitialData({
  manifest: "https://example.org/iiif/manifest",
});

var uv = UV.init("uv", data);
urlAdapter.bindTo(uv);
```

## index-manual.html

This shows how to handle state changes manually. You can skip `bindTo` and subscribe to UV's events directly, e.g.:

```js
uv.on(
  "canvasIndexChange",
  function (canvasIndex) {
    urlAdapter.set("cv", canvasIndex);
  },
  false
);
```