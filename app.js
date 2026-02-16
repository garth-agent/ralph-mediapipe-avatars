import * as THREE from 'https://unpkg.com/three@0.159.0/build/three.module.js';
import { GLTFLoader } from 'https://unpkg.com/three@0.159.0/examples/jsm/loaders/GLTFLoader.js';
// Kalidokit from unpkg (UMD) we'll access via window.Kalidokit after dynamic import

const startBtn = document.getElementById('start');
const statusSpan = document.getElementById('status');
const video = document.getElementById('input_video');
const canvas = document.getElementById('three-canvas');

let scene, camera, renderer, avatar;

function initThree(){
  renderer = new THREE.WebGLRenderer({canvas, antialias:true});
  renderer.setSize(window.innerWidth, window.innerHeight);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.set(0,1.6,2.5);
  const light = new THREE.HemisphereLight(0xffffff,0x444444,1.2);
  scene.add(light);
  const dir = new THREE.DirectionalLight(0xffffff,0.8); dir.position.set(0,10,10); scene.add(dir);
}

async function loadAvatar(){
  const loader = new GLTFLoader();
  // Example RPM avatar — users should replace with their own glb URL
  const url = 'https://models.readyplayer.me/your-model.glb';
  try{
    const gltf = await loader.loadAsync(url);
    avatar = gltf.scene;
    avatar.scale.setScalar(1.0);
    avatar.position.set(0,0,0);
    scene.add(avatar);
    statusSpan.textContent = 'avatar loaded (replace URL with real RPM model)';
  }catch(e){
    console.warn('avatar load failed', e);
    statusSpan.textContent = 'avatar load failed — use console for details';
  }
}

function animate(){
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

startBtn.addEventListener('click', async ()=>{
  startBtn.disabled = true;
  statusSpan.textContent = 'starting…';
  initThree();
  await loadAvatar();
  await startCamera();
  // lazy-load Kalidokit + Mediapipe Holistic
  await import('https://cdn.jsdelivr.net/npm/kalidokit@1.1.2/dist/kalidokit.umd.js');
  statusSpan.textContent = 'Kalidokit loaded';
  // Minimal loop: read video and pretend to animate head
  animate();
  statusSpan.textContent = 'running (demo placeholder)';
});

async function startCamera(){
  try{
    const stream = await navigator.mediaDevices.getUserMedia({video:{width:640,height:480}, audio:false});
    video.srcObject = stream;
    await video.play();
    statusSpan.textContent = 'camera started';
  }catch(e){
    statusSpan.textContent = 'camera permission denied';
    console.error(e);
  }
}

window.addEventListener('resize', ()=>{
  if(renderer && camera){
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
});
