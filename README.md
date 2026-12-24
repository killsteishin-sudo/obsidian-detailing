# Obsidian Detailing

[Open the live demo](https://killsteishin-sudo.github.io/obsidian-detailing/)

An independent front-end and interaction design concept for a fictional car detailing studio. Built for a personal portfolio. The gallery uses licensed photography, the opening sequence is a real-time 3D visualization, and the before-and-after demonstration uses two renders of one model. No vehicle manufacturer or client commissioned this project.

## Explore

- Rotate the Ferrari 458 by dragging, swiping horizontally or focusing the car and pressing the left and right arrow keys. Home restores its original angle.
- Choose Graphite, Rosso or Pearl. Scroll through cleaning, correction and protection, or jump between the three chapter controls.
- Compare finishes with a draggable slider, filter the project gallery and open any image in a dialog.
- Choose vehicle size and treatments for an illustrative USD estimate. Use sample data to preview a booking. The form does not transmit, reserve or collect payment.

## Run locally

Serve this folder from a static HTTP server. For example, run the following from the directory containing index.html.

```sh
python3 -m http.server 8092 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:8092/). Opening index.html directly from disk uses the image fallback. Full rendering requires JavaScript, WebGL 2 and WebAssembly. The reduced motion preference disables the camera journey and automatic animation. The accessible service links, pricing tools and manual controls remain available.

## Deployment

GitHub Pages serves this site from the root of the main branch.

Copy this folder's contents to the root of a static host. Keep assets/ intact and allow same-origin access to assets/italia.bin. All runtime paths are relative, including when hosted under a GitHub Pages project path. No build step, keys or third-party runtime requests are required.

The entry point is index.html. Styles are in style.css. The service list, comparison, gallery, calculator and demo form live in studio.js. The prebuilt assets/drive.js contains the camera controls, renderer, shaders, Three.js and the meshoptimizer decoder.

See [credits and licenses](CREDITS.md) before distributing the project.
