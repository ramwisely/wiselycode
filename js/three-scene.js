/**
 * Wisely Technologies - 3D Hero Scene
 * Enterprise systems orbiting around an AI core
 * - Outer rings: connected enterprise platforms (SAP, AWS, etc.)
 * - Center: AI intelligence core
 * - Minimal, futuristic design with white/silver glow
 */
(function() {
  function initThreeScene() {
    var container = document.getElementById('hero-3d');
    if (!container || typeof THREE === 'undefined') return;

    var width = container.offsetWidth;
    var height = container.offsetHeight;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 4.2;

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Soft white-silver (#E6E6E6) - elegant, visible on dark background
    var orbitColor = 0xE6E6E6;
    var orbitColorInner = 0xF0F0F0;
    var orbitGlowColor = 0xFFFFFF;

    // --- Enterprise platform rings (outer orbit - connected systems) ---
    var geometryGlow = new THREE.TorusGeometry(1.14, 0.14, 24, 64);
    var materialGlow = new THREE.MeshBasicMaterial({
      color: orbitGlowColor,
      wireframe: true,
      transparent: true,
      opacity: 0.42
    });
    var torusGlow = new THREE.Mesh(geometryGlow, materialGlow);
    torusGlow.rotation.x = Math.PI * 0.22;
    torusGlow.rotation.y = Math.PI * 0.1;
    scene.add(torusGlow);

    // --- Wireframe Torus (outer enterprise ring) ---
    var geometry = new THREE.TorusGeometry(1.1, 0.12, 24, 64);
    var material = new THREE.MeshBasicMaterial({
      color: orbitColor,
      wireframe: true,
      transparent: true,
      opacity: 0.82
    });
    var torus = new THREE.Mesh(geometry, material);
    torus.rotation.x = Math.PI * 0.22;
    torus.rotation.y = Math.PI * 0.1;
    scene.add(torus);

    // --- Enterprise platform rings (inner orbit) ---
    var geometry2Glow = new THREE.TorusGeometry(0.78, 0.09, 20, 48);
    var material2Glow = new THREE.MeshBasicMaterial({
      color: 0xE6E6E6,
      wireframe: true,
      transparent: true,
      opacity: 0.48
    });
    var torus2Glow = new THREE.Mesh(geometry2Glow, material2Glow);
    torus2Glow.rotation.x = Math.PI * 0.35;
    torus2Glow.rotation.y = Math.PI * 0.55;
    scene.add(torus2Glow);

    // --- Wireframe Torus (inner enterprise ring) ---
    var geometry2 = new THREE.TorusGeometry(0.75, 0.08, 20, 48);
    var material2 = new THREE.MeshBasicMaterial({
      color: orbitColorInner,
      wireframe: true,
      transparent: true,
      opacity: 0.82
    });
    var torus2 = new THREE.Mesh(geometry2, material2);
    torus2.rotation.x = Math.PI * 0.35;
    torus2.rotation.y = Math.PI * 0.55;
    scene.add(torus2);

    // --- AI core (center - intelligence hub) ---
    var coreGlowGeometry = new THREE.SphereGeometry(0.22, 16, 12);
    var coreGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0xE8E8E8,
      transparent: true,
      opacity: 0.1,
      wireframe: false
    });
    var coreGlow = new THREE.Mesh(coreGlowGeometry, coreGlowMaterial);
    scene.add(coreGlow);

    var centerGeometry = new THREE.IcosahedronGeometry(0.18, 1);
    var centerMaterial = new THREE.MeshBasicMaterial({
      color: 0xE8E8E8,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    var centerObject = new THREE.Mesh(centerGeometry, centerMaterial);
    scene.add(centerObject);

    // --- Platform connection nodes (enterprise systems on the ring) ---
    var posAttr = geometry.getAttribute ? geometry.getAttribute('position') : (geometry.attributes && geometry.attributes.position);
    if (!posAttr || !posAttr.array) posAttr = geometry.attributes.position;
    var posArray = posAttr && posAttr.array;
    var vertexCount = posAttr ? posAttr.count : 0;
    var nodes;
    if (posArray && vertexCount > 0) {
      var step = 5;
      var nodeCount = Math.floor(vertexCount / step);
      var nodePositions = new Float32Array(nodeCount * 3);
      for (var n = 0; n < nodeCount; n++) {
        var i = n * step;
        nodePositions[n * 3] = posArray[i * 3];
        nodePositions[n * 3 + 1] = posArray[i * 3 + 1];
        nodePositions[n * 3 + 2] = posArray[i * 3 + 2];
      }
      var nodeGeometry = new THREE.BufferGeometry();
      nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
      var nodeMaterial = new THREE.PointsMaterial({
        color: 0xE8E8E8,
        size: 0.08,
        transparent: true,
        opacity: 0.75,
        sizeAttenuation: true
      });
      nodes = new THREE.Points(nodeGeometry, nodeMaterial);
      nodes.rotation.x = torus.rotation.x;
      nodes.rotation.y = torus.rotation.y;
      nodes.rotation.z = torus.rotation.z;
      scene.add(nodes);
    }

    // --- Data flow particles (signals between platforms and AI core) ---
    var particleCount = 14;
    var particlePositions = new Float32Array(particleCount * 3);
    var particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    var particleMaterial = new THREE.PointsMaterial({
      color: 0xFFFFFF,
      size: 0.1,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true
    });
    var particles = new THREE.Points(particleGeometry, particleMaterial);
    particles.rotation.x = torus.rotation.x;
    particles.rotation.y = torus.rotation.y;
    particles.rotation.z = torus.rotation.z;
    scene.add(particles);

    var R = 1.1;
    var r = 0.12;
    var particlePhase = 0;
    var time = 0;

    // --- Orbiting platform indicators (subtle dots on enterprise rings) ---
    var orbitDotsCount = 5;
    var orbitDotsPositions = new Float32Array(orbitDotsCount * 3);
    var orbitDotsGeometry = new THREE.BufferGeometry();
    orbitDotsGeometry.setAttribute('position', new THREE.BufferAttribute(orbitDotsPositions, 3));

    var orbitDotsMaterial = new THREE.PointsMaterial({
      color: 0xE8E8E8,
      size: 0.1,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true
    });
    var orbitDots = new THREE.Points(orbitDotsGeometry, orbitDotsMaterial);
    var orbitDotsGroup = new THREE.Group();
    orbitDotsGroup.rotation.x = Math.PI * 0.22;
    orbitDotsGroup.rotation.y = Math.PI * 0.1;
    orbitDotsGroup.add(orbitDots);
    scene.add(orbitDotsGroup);

    // Dot config: [ringRadius, tubeRadius, phaseOffset, speedMultiplier] - outer R=1.1 r=0.12, inner R=0.75 r=0.08
    var orbitDotsConfig = [
      [1.1, 0.12, 0, 1],
      [1.1, 0.12, Math.PI * 0.66, 1],
      [1.1, 0.12, Math.PI * 1.33, 1],
      [0.75, 0.08, Math.PI * 0.5, -1.2],
      [0.75, 0.08, Math.PI * 1.5, -1.2]
    ];

    function updateOrbitDots() {
      var pos = orbitDotsGeometry.attributes.position;
      var arr = pos.array;
      var slowPhase = time * 0.15;
      for (var i = 0; i < orbitDotsCount; i++) {
        var cfg = orbitDotsConfig[i];
        var Rdot = cfg[0], rdot = cfg[1], phaseOff = cfg[2], speed = cfg[3];
        var u = slowPhase * speed + phaseOff;
        var v = 0;
        var x = (Rdot + rdot * Math.cos(v)) * Math.cos(u);
        var y = (Rdot + rdot * Math.cos(v)) * Math.sin(u);
        var z = rdot * Math.sin(v);
        arr[i * 3] = x;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = z;
      }
      pos.needsUpdate = true;
    }

    function updateParticles() {
      var pos = particleGeometry.attributes.position;
      var arr = pos.array;
      for (var i = 0; i < particleCount; i++) {
        var u = (i / particleCount) * Math.PI * 2 + particlePhase;
        var v = 0;
        var x = (R + r * Math.cos(v)) * Math.cos(u);
        var y = (R + r * Math.cos(v)) * Math.sin(u);
        var z = r * Math.sin(v);
        arr[i * 3] = x;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = z;
      }
      pos.needsUpdate = true;
    }
    updateParticles();

    // --- Animation loop (smooth, premium pace) ---
    // Full rotation in ~25s: 2*PI/25 rad/s ≈ 0.251, per frame ~0.0042
    var rotSpeed = (Math.PI * 2) / (25 * 60);

    function animate() {
      requestAnimationFrame(animate);
      time += 0.016;

      // AI core: slow rotation + subtle pulse
      centerObject.rotation.x += 0.0004 * 0.6;
      centerObject.rotation.y += 0.0004 * 0.8;
      coreGlow.rotation.x = centerObject.rotation.x;
      coreGlow.rotation.y = centerObject.rotation.y;
      var corePulse = 0.09 + Math.sin(time * (Math.PI * 2 / 6)) * 0.05;
      coreGlowMaterial.opacity = Math.min(0.18, corePulse);
      centerMaterial.opacity = 0.5 + Math.sin(time * (Math.PI * 2 / 6)) * 0.08;

      // Subtle scale pulse (expand/contract, 5s cycle)
      var scalePulse = 1 + Math.sin(time * (Math.PI * 2 / 5)) * 0.015;
      torus.scale.setScalar(scalePulse);
      torusGlow.scale.setScalar(scalePulse);
      torus2.scale.setScalar(scalePulse);
      torus2Glow.scale.setScalar(scalePulse);

      // Outer ring: clockwise (negative Y)
      torus.rotation.y -= rotSpeed;
      torusGlow.rotation.y = torus.rotation.y;
      torusGlow.rotation.x = torus.rotation.x;

      // Inner ring: counter-clockwise (positive Y)
      torus2.rotation.y += rotSpeed;
      torus2Glow.rotation.y = torus2.rotation.y;
      torus2Glow.rotation.x = torus2.rotation.x;

      // Subtle glow pulse on orbit rings (5s cycle)
      var pulse = Math.sin(time * (Math.PI * 2 / 5)) * 0.06;
      materialGlow.opacity = 0.42 + pulse;
      material2Glow.opacity = 0.48 + pulse * 0.6;

      if (nodes) {
        nodes.rotation.x = torus.rotation.x;
        nodes.rotation.y = torus.rotation.y;
        nodes.rotation.z = torus.rotation.z;
      }
      particlePhase += 0.005;
      particles.rotation.x = torus.rotation.x;
      particles.rotation.y = torus.rotation.y;
      particles.rotation.z = torus.rotation.z;
      updateParticles();

      orbitDotsGroup.rotation.x = torus.rotation.x;
      orbitDotsGroup.rotation.y = torus.rotation.y;
      orbitDotsGroup.rotation.z = torus.rotation.z;
      updateOrbitDots();

      var dotGlow = 0.6 + Math.sin(time * (Math.PI * 2 / 5)) * 0.12;
      orbitDotsMaterial.opacity = Math.min(0.85, dotGlow);

      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      width = container.offsetWidth;
      height = container.offsetHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
    window.addEventListener('resize', onResize);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeScene);
  } else {
    initThreeScene();
  }
})();
