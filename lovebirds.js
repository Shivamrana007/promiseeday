// lovebird.js
let scene, camera, renderer;
let lovebird1, lovebird2; // References to our 3D birds

function initLovebirds(containerId) {
    // Get the container for our 3D canvas
    const container = document.getElementById(containerId);
    
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Create simple "Lovebirds" (represented by spheres for simplicity)
    const birdMaterial1 = new THREE.MeshPhongMaterial({ color: 0xeb82b7, shininess: 80 }); // Pinkish purple
    const birdMaterial2 = new THREE.MeshPhongMaterial({ color: 0xa29bfe, shininess: 80 }); // Soft purple
    const birdGeometry = new THREE.SphereGeometry(0.3, 16, 16); // Small sphere

    lovebird1 = new THREE.Mesh(birdGeometry, birdMaterial1);
    lovebird2 = new THREE.Mesh(birdGeometry, birdMaterial2);

    lovebird1.position.set(-1, 0, 0); // Position them apart
    lovebird2.position.set(1, 0, 0);

    scene.add(lovebird1);
    scene.add(lovebird2);

    // Add lighting
    const light = new THREE.DirectionalLight(0xffffff, 1.2);
    light.position.set(0, 0, 10);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x404040, 1.0)); // Soft ambient light

    camera.position.z = 5;

    // Animation loop
    function animateLovebirds() {
        requestAnimationFrame(animateLovebirds);

        // Simple floating and circling animation
        const time = Date.now() * 0.001;
        lovebird1.position.x = Math.sin(time * 0.5) * 1.5 - 0.5;
        lovebird1.position.y = Math.cos(time * 0.7) * 0.5 + 0.5;
        lovebird1.rotation.y += 0.02;

        lovebird2.position.x = Math.cos(time * 0.5) * 1.5 + 0.5;
        lovebird2.position.y = Math.sin(time * 0.7) * 0.5 - 0.5;
        lovebird2.rotation.y -= 0.02;

        renderer.render(scene, camera);
    }
    animateLovebirds();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Function to clean up the lovebird scene when moving pages
function cleanupLovebirdScene() {
    if (renderer && renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
        renderer.dispose();
        scene = null;
        camera = null;
        renderer = null;
        lovebird1 = null;
        lovebird2 = null;
    }
}