import "./styles.css";
import { init } from "universalviewer";
import "universalviewer/dist/esm/index.css";

const uv = init("uv1", {
  manifest: "https://wellcomelibrary.org/iiif/b18035723/manifest",
});

uv.on("load", function (e) {
  console.log(uv._assignedContentHandler.extension.helper.getCanvases());
});
