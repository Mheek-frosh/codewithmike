import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const SKIN_COLOR = 0xc68642;
const SKIN_ROUGHNESS = 0.74;

const applyMaterial = (
  mesh: THREE.Mesh,
  material: THREE.Material | THREE.Material[]
) => {
  mesh.material = material;
};

const makeSkinMaterial = () =>
  new THREE.MeshStandardMaterial({
    color: SKIN_COLOR,
    roughness: SKIN_ROUGHNESS,
    metalness: 0.02,
    map: null,
    vertexColors: false,
  });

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
            character.traverse((child: THREE.Object3D) => {
              if (!(child as THREE.Mesh).isMesh) return;

              const mesh = child as THREE.Mesh;
              child.castShadow = true;
              child.receiveShadow = true;
              mesh.frustumCulled = true;

              const lowerName = child.name.toLowerCase();

              if (
                lowerName.includes("eye") ||
                lowerName.includes("pupil") ||
                lowerName.includes("sclera") ||
                lowerName.includes("iris") ||
                lowerName.includes("lash") ||
                lowerName.includes("brow") ||
                lowerName.includes("cornea") ||
                lowerName.includes("eyebrow")
              ) {
                return;
              }

              if (
                lowerName.includes("computer") ||
                lowerName.includes("desk") ||
                lowerName.includes("screen") ||
                lowerName.includes("monitor") ||
                lowerName.includes("keyboard") ||
                lowerName.includes("mouse") ||
                lowerName.includes("table") ||
                lowerName.includes("chair") ||
                lowerName.includes("prop") ||
                lowerName.includes("wire") ||
                lowerName.includes("stand") ||
                lowerName.includes("light") ||
                lowerName.includes("display") ||
                lowerName.includes("mac") ||
                lowerName.includes("laptop") ||
                lowerName.includes("glass") ||
                lowerName.includes("button") ||
                lowerName.includes("lamp") ||
                lowerName.includes("shelf") ||
                lowerName.includes("board") ||
                lowerName.includes("key") ||
                lowerName === "plane" ||
                lowerName === "plane002" ||
                lowerName === "plane003" ||
                lowerName === "plane004" ||
                lowerName === "plane.002" ||
                lowerName === "plane.003" ||
                lowerName === "plane.004" ||
                lowerName.includes("cube002") ||
                lowerName.includes("cube.002") ||
                lowerName.includes("ground")
              ) {
                return;
              }

              if (
                lowerName.includes("hat") ||
                lowerName.includes("cap") ||
                lowerName.includes("hair") ||
                lowerName.includes("helmet")
              ) {
                applyMaterial(
                  mesh,
                  new THREE.MeshStandardMaterial({
                    color: 0x111111,
                    roughness: 0.62,
                    metalness: 0.04,
                  })
                );
                return;
              }

              if (
                lowerName.includes("shirt") ||
                lowerName.includes("top") ||
                lowerName.includes("sleeve") ||
                lowerName.includes("torso") ||
                lowerName.includes("hoodie") ||
                lowerName.includes("jacket") ||
                lowerName.includes("body.shirt") ||
                lowerName.includes("bodyshirt")
              ) {
                applyMaterial(
                  mesh,
                  new THREE.MeshStandardMaterial({
                    color: 0x0d0d0d,
                    roughness: 0.74,
                    metalness: 0.02,
                  })
                );
                return;
              }

              if (
                lowerName.includes("pant") ||
                lowerName.includes("trouser") ||
                lowerName.includes("jeans")
              ) {
                applyMaterial(
                  mesh,
                  new THREE.MeshStandardMaterial({
                    color: 0x1a1a1a,
                    roughness: 0.82,
                  })
                );
                return;
              }

              if (
                lowerName.includes("shoe") ||
                lowerName.includes("boot") ||
                lowerName.includes("sneaker") ||
                lowerName.includes("sole")
              ) {
                applyMaterial(
                  mesh,
                  new THREE.MeshStandardMaterial({
                    color: lowerName.includes("sole") ? 0x1c1c1c : 0xf3f3f3,
                    roughness: 0.48,
                  })
                );
                return;
              }

              // Face.002 is an empty helper. Three.js sanitizes Plane.007 to Plane007.
              if (
                lowerName.includes("face") ||
                lowerName.includes("ear") ||
                lowerName.includes("neck") ||
                lowerName.includes("hand") ||
                lowerName.includes("head") ||
                lowerName.includes("skin") ||
                lowerName === "plane007" ||
                lowerName === "plane.007" ||
                (mesh as THREE.SkinnedMesh).isSkinnedMesh
              ) {
                applyMaterial(mesh, makeSkinMaterial());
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
