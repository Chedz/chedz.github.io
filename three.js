import * as THREE from 'three';

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById("canvasContainer").appendChild(renderer.domElement);

// Sets the color of the background.
renderer.setClearColor(0xFEFEFE);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Add Event Listener for scrolling
let globalYScrollAmount = 0;
// what should we do when scrolling occurs
function runOnScroll(yScrollAmount) {
    // not the most exciting thing, but a thing nonetheless
    console.log(yScrollAmount);

    globalYScrollAmount+=yScrollAmount;

    if(globalYScrollAmount > document.body.scrollHeight) globalYScrollAmount = document.body.scrollHeight;
    if(globalYScrollAmount < 0) globalYScrollAmount = 0;

    let scrollPercent = (globalYScrollAmount / document.body.scrollHeight) * 100;

    document.getElementById('scrollProgress').innerText = 'Scroll Progress : ' + scrollPercent.toFixed(2);

    camera.position.set(scrollPercent, 3, 16);
    camera.lookAt(0, 2, 0);
};
  
document.addEventListener('wheel', (event) => {runOnScroll(event.deltaY)});


// Camera positioning.
camera.position.set(0, 3, 16);
camera.lookAt(0, 2, 0);
// Has to be done everytime we update the camera position.
// orbit.update();

// Creates a 12 by 12 grid helper.
const gridHelper = new THREE.GridHelper(12, 12);
scene.add(gridHelper);

// Creates an axes helper with an axis length of 4.
const axesHelper = new THREE.AxesHelper(4);
scene.add(axesHelper);

function animate() {
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

window.addEventListener('resize', function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});