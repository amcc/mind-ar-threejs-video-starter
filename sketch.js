import * as THREE from "three";
import { MindARThree } from "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-three.prod.js";

const start = async () => {
  // load MindAR and initialize it with the container and target file
  // change "card.mind" to the path of your target file if it's different
  const mindarThree = new MindARThree({
    container: document.querySelector("#container"),
    imageTargetSrc: "card.mind",
  });

  // setup three.js scene, camera, and renderer
  const { renderer, scene, camera } = mindarThree;
  // the anchor will be tracked to the target
  const anchor = mindarThree.addAnchor(0);

  // get the video element from the web page
  const video = document.querySelector("#demo-video");
  if (!video) {
    throw new Error("Could not find #demo-video in index.html");
  }

  // create a video texture from the video element
  const videoTexture = new THREE.VideoTexture(video);
  videoTexture.colorSpace = THREE.SRGBColorSpace;
  videoTexture.minFilter = THREE.LinearFilter;
  videoTexture.magFilter = THREE.LinearFilter;

  // make the video aspect ration match your target
  // change the aspect ratio below
  const targetAspectRatio = 16 / 9; // width / height for your card target
  const planeWidth = 1;
  const planeHeight = planeWidth / targetAspectRatio;
  const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight);
  const material = new THREE.MeshBasicMaterial({
    map: videoTexture,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const videoPlane = new THREE.Mesh(geometry, material);

  anchor.group.add(videoPlane);

  // make sure mindAR and the video is ready
  await mindarThree.start();
  try {
    await video.play();
  } catch (error) {
    console.warn("Video autoplay was blocked:", error);
  }

  renderer.setAnimationLoop(() => {
    renderer.render(scene, camera);
  });
};

start();
