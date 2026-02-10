import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                // Log names to console for debugging if needed
                // console.log("Mesh:", child.name);

                const lowerName = child.name.toLowerCase();

                // 1. STRICT EXCLUSIONS - DO NOT TOUCH THESE

                // EYES AND EYEBROWS ONLY - Must keep original texture
                // Explicitly excluding only eyes and eyebrows as user requested
                if (lowerName.includes("eye") || lowerName.includes("pupil") || lowerName.includes("sclera") || lowerName.includes("iris") ||
                  lowerName.includes("lash") || lowerName.includes("brow") || lowerName.includes("cornea") || lowerName.includes("eyebrow")) {
                  return;
                }

                // PROPS - Desktop, Computer, etc. - Keep original
                if (lowerName.includes("computer") || lowerName.includes("desk") || lowerName.includes("screen") || lowerName.includes("monitor") ||
                  lowerName.includes("keyboard") || lowerName.includes("mouse") || lowerName.includes("table") || lowerName.includes("chair") ||
                  lowerName.includes("prop") || lowerName.includes("wire") || lowerName.includes("stand") || lowerName.includes("light") ||
                  lowerName.includes("display") || lowerName.includes("mac") || lowerName.includes("pc") || lowerName.includes("laptop") ||
                  lowerName.includes("tech") || lowerName.includes("glass") || lowerName.includes("button") || lowerName.includes("lamp") ||
                  lowerName.includes("shelf") || lowerName.includes("board") ||
                  lowerName.includes("cube") || lowerName.includes("box") || lowerName.includes("plane") || lowerName.includes("cylinder") ||
                  lowerName.includes("rect") || lowerName.includes("circle")) {
                  return;
                }

                // 2. CLOTHING - Specific Colors
                // Cap/Hat - Black
                if (lowerName.includes("hat") || lowerName.includes("cap") || lowerName.includes("hair") || lowerName.includes("helmet")) {
                  mesh.material = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 });
                }
                // Shirt/Top - Black
                else if (lowerName.includes("shirt") || lowerName.includes("top") || lowerName.includes("sleeve") || lowerName.includes("torso") || lowerName.includes("hoodie") || lowerName.includes("jacket")) {
                  mesh.material = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.7 });
                }
                // Pants - Dark
                else if (lowerName.includes("pant") || lowerName.includes("leg") || lowerName.includes("trouser") || lowerName.includes("jeans")) {
                  mesh.material = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
                }
                // Shoes - White
                else if (lowerName.includes("shoe") || lowerName.includes("foot") || lowerName.includes("boot") || lowerName.includes("sneaker")) {
                  mesh.material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
                }

                // 3. SKIN / FACE / MOUTH - FORCE PEACH COLOR
                // Catches explicit skin parts AND falls through for anything else (like the face itself if unnamed)
                // User explicitly asked for Mouth to be skin colored too.
                else {
                  mesh.material = new THREE.MeshStandardMaterial({
                    color: 0xffcd94, // Warm Peach matches Ear/Neck
                    roughness: 0.5,
                    metalness: 0,
                    map: null, // CRITICAL: Remove texture to force color
                    vertexColors: false
                  });
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            const footR = character!.getObjectByName("footR");
            const footL = character!.getObjectByName("footL");
            if (footR) footR.position.y = 3.36;
            if (footL) footL.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
