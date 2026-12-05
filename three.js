import * as THREE from 'three';

const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById("canvasContainer").appendChild(renderer.domElement);

// Sets the color of the background.
renderer.setClearColor(0x000000, 0);
const scene = new THREE.Scene();
const darkBlue = new THREE.Color(0x071827);
const black = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Add Event Listener for scrolling
let scrollPercent = 0;
document.getElementById('scrollProgress').innerText = 'Scroll Progress : ' + scrollPercent.toFixed(2);
function runOnScroll() {

    scrollPercent =
    ((document.documentElement.scrollTop || document.body.scrollTop) /
        ((document.documentElement.scrollHeight ||
            document.body.scrollHeight) -
            document.documentElement.clientHeight)) *
    100;

    //update scroll progress text
    document.getElementById('scrollProgress').innerText = 'Scroll Progress : ' + scrollPercent.toFixed(2);

    //make all scene modifications here
    camera.position.set(scrollPercent, 3, 16); // currently increase x position as scroll increases
    camera.lookAt(0, 2, 0); // always look at scene center

    /**
     * new plan will be to:
     * create a scene with a black background, and as the user scrolls down, the background will transition to a dark blue color. This will create a visual effect of moving from a dark space to a more vibrant environment.
     * 
     * A spline will be created for the camera to follow, and as the user scrolls, the camera will move along this spline. The spline will be designed to create a smooth and visually appealing path for the camera to follow, enhancing the overall experience of the scene.
     * 
     * The camera will be positioned to look at the center of the scene, ensuring that the user always has a clear view of the main elements in the scene. This will help to create a sense of depth and immersion as the user navigates through the environment.
     * 
     * Overall, this plan aims to create a dynamic and engaging experience for the user, with smooth camera movements and visually appealing transitions that enhance the overall atmosphere of the scene.
     */

    const scrollFraction = THREE.MathUtils.clamp(scrollPercent / 100, 0, 1);

    scene.background = darkBlue.clone().lerp(black, scrollFraction);

};
  
document.addEventListener('scroll', runOnScroll, { passive: true });
runOnScroll();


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

scene.background =  new THREE.Color(0x071827);

function animate() {
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

window.addEventListener('resize', function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});