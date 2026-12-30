---
title: "Read Node"
description: Load JPG, PNG and EXR images into a Flair Graph with the read node.
sidebar:
  order: 4
---
The _read_ node can load external images onto the Flair Graph. Supported formats are _*.jpg_, _*.png_ and _*.exr_. When a _read_ node is created, a file dialog will appear to select the image right away.

<figure class="aio-ui">
<img src="/media/maya/graph/read-node/read_params.png" alt="Read node parameters" />
<figcaption>Read node parameters when the node is selected.</figcaption>
</figure>

1. The image file path (absolute paths).
2. The button to browse for an image
3. The format that the file should be read in (the graph needs to be reconnected for changes to be made)
