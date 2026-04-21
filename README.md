# MindAR Video Starter

A simple augmented reality demo that plays a video on top of a physical image target using [MindAR](https://hiukim.github.io/mind-ar-js-doc/) and Three.js.

Point your camera at the target image and a video will play overlaid on it.

---

## Files

| File | What it does |
|---|---|
| `index.html` | Sets up the page, loads the video element, and links the libraries |
| `sketch.js` | Contains all the AR and 3D logic — this is the main file to edit |
| `card.mind` | The compiled target image file MindAR uses for tracking |
| `video.mp4` | The video that plays on the target |

---

## Getting started

You need to serve the files over a local web server — opening `index.html` directly from the file system will not work because browsers block camera access on `file://` URLs.

A simple option is the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code. Click **Go Live** in the bottom bar and it will open the project in your browser.

---

## Things to change

### Swap the video

Replace `video.mp4` with your own video file. If you rename it, update the `src` attribute in `index.html`:

```html
<video id="demo-video" src="your-video.mp4" ...>
```

### Change the target image

Replace `card.mind` with your own compiled target file. Update the path in `sketch.js`:

```js
imageTargetSrc: "your-target.mind",
```

See [Creating a target image](#creating-a-target-image) below for how to make a `.mind` file.

### Adjust the aspect ratio

The plane that the video sits on needs to match the proportions of your target image. Change the `targetAspectRatio` value in `sketch.js`:

```js
const targetAspectRatio = 16 / 9; // width divided by height
```

For example:
- A landscape A4 card → roughly `1.41`
- A square image → `1`
- A portrait phone screen → `9 / 16`

---

## Creating a target image

MindAR needs a compiled `.mind` file generated from your target image.

1. Go to the **MindAR Image Target Compiler**:  
   👉 https://hiukim.github.io/mind-ar-js-doc/tools/compile

2. Upload a clear, high-contrast image (printed cards, posters, and magazine covers work well — avoid plain colours or repeating patterns).

3. Click **Start** and wait for it to compile.

4. Download the `.mind` file and place it in your project folder.

5. Update `imageTargetSrc` in `sketch.js` to point to your new file.

**Tips for a good target image:**
- Use images with lots of detail and varied texture.
- Avoid plain backgrounds, simple logos, or large areas of solid colour.
- The compiler will show a star rating — aim for 4–5 stars.

---

## Further reading

- [MindAR documentation](https://hiukim.github.io/mind-ar-js-doc/)
- [MindAR image tracking guide](https://hiukim.github.io/mind-ar-js-doc/quick-start/overview)
- [Three.js documentation](https://threejs.org/docs/)
