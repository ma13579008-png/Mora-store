# Quick Start Guide - Eco-Friendly Perfume Boutique 3D Scene

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The browser will automatically open to `http://localhost:3000`

### 3. Explore the Scene
- **Drag** with mouse to rotate the camera
- **Scroll** to zoom in/out
- **Right-click + drag** to pan
- **Double-click** to reset the view

## What You'll See

### Immediate View
Upon loading, you'll see:
- A rustic boutique building with a moss-covered roof
- Lush forest surroundings with tall trees
- Golden sunlight filtering through the canopy
- Floating particles (dust, fireflies, falling leaves)
- A gravel path leading to the entrance

### Detailed Elements to Explore

**Zoom in on the Building:**
- Bamboo support columns with ring details
- Carved wooden door with botanical motifs
- Vine-framed windows
- Solar lanterns along the path
- Potted bonsai trees at the entrance

**Look Inside (through windows):**
- Perfume bottles on circular display
- Living walls with vertical gardens
- Hanging orchid planters from ceiling
- Consultation counter with natural wood
- Sampling nook with colorful bottles

**Explore the Environment:**
- Dense forest with 100+ trees
- Fallen logs with moss
- Distant waterfall (look toward -40, -50)
- Meandering stream with pebbles
- Wild garden with ferns and flowers
- Mushrooms scattered on the ground

### Atmospheric Effects

**Lighting:**
- Golden hour sun from upper right
- Warm orange/peach tones
- Dappled shadows on ground
- Volumetric god rays (light shafts)

**Particles:**
- **Dust motes**: Floating gently throughout
- **Fireflies**: Pulsing yellow-green lights near ground
- **Leaves**: Falling and spiraling down
- **Light particles**: Enhancing sun ray effect

## Performance Tips

### If experiencing lag:

1. **Reduce Quality in Browser:**
   - Close other tabs
   - Update graphics drivers
   - Use Chrome/Edge for best performance

2. **Modify Code for Performance:**

In `src/particles.js`, reduce particle counts:
```javascript
const particleCount = 1000; // Was 2000
const fireflyCount = 25;    // Was 50
const leafCount = 50;       // Was 100
```

In `src/environment.js`, reduce tree counts:
```javascript
{ count: 15, distance: 20, height: 12, radius: 0.4 }, // Was 30
{ count: 20, distance: 35, height: 15, radius: 0.5 }, // Was 40
{ count: 25, distance: 50, height: 18, radius: 0.6 }  // Was 50
```

In `src/main.js`, disable shadows:
```javascript
renderer.shadowMap.enabled = false; // Was true
```

## Camera Presets

Add these to your code for quick camera positions:

```javascript
// Close-up of entrance
camera.position.set(0, 3, 12);
controls.target.set(0, 2, 5);

// Interior view
camera.position.set(0, 3, 8);
controls.target.set(0, 2, 0);

// Aerial view
camera.position.set(0, 40, 0);
controls.target.set(0, 0, 0);

// Side view
camera.position.set(20, 5, 0);
controls.target.set(0, 3, 0);

// Default view (reset)
camera.position.set(25, 15, 35);
controls.target.set(0, 2, 0);
```

## Customization Quick Wins

### Change Time of Day

**Sunrise (cool blue-pink):**
```javascript
// In src/lighting.js, line 8
const directionalLight = new THREE.DirectionalLight(0xffb6c1, 0.8);
```

**Midday (bright white):**
```javascript
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
```

**Sunset (deep orange):**
```javascript
const directionalLight = new THREE.DirectionalLight(0xff7f50, 1.0);
```

### Add More Perfume Bottles

In `src/storeInterior.js`, line 67:
```javascript
const bottleCount = 20; // Increase from 12
```

### Change Fog Density

In `src/main.js`, line 11:
```javascript
scene.fog = new THREE.FogExp2(0x6b8e5d, 0.025); // Increase from 0.015 for denser fog
```

### Enable Camera Sway

In `src/main.js`, line 108, uncomment:
```javascript
camera.position.y += Math.sin(elapsedTime * 0.3) * 0.005;
```

## Troubleshooting

### Black Screen
- Check browser console (F12) for errors
- Ensure WebGL 2.0 is supported: Visit `https://get.webgl.org/webgl2/`
- Try a different browser

### Poor Performance
- See "Performance Tips" above
- Check GPU usage in Task Manager
- Reduce browser window size
- Lower monitor resolution

### Missing Elements
- Clear browser cache (Ctrl+Shift+Delete)
- Run `npm install` again
- Check all files are present in `src/` folder

### Controls Not Working
- Click on the canvas to focus
- Check if OrbitControls loaded: View browser console
- Try refreshing the page

## Building for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

Build output will be in `dist/` folder, ready to deploy.

## Next Steps

1. **Experiment with colors** - Try different perfume bottle colors
2. **Add more plants** - Increase variety in the garden
3. **Create day/night cycle** - Animate lighting over time
4. **Add interactivity** - Click on bottles for information
5. **Implement audio** - Birds chirping, water sounds

## Keyboard Shortcuts (Optional Enhancement)

Add these to `src/main.js` for quick controls:

```javascript
window.addEventListener('keydown', (event) => {
  switch(event.key) {
    case 'r': // Reset view
      camera.position.set(25, 15, 35);
      controls.target.set(0, 2, 0);
      break;
    case 'i': // Interior view
      camera.position.set(0, 3, 8);
      controls.target.set(0, 2, 0);
      break;
    case 'e': // Entrance view
      camera.position.set(0, 3, 12);
      controls.target.set(0, 2, 5);
      break;
  }
  controls.update();
});
```

## Resources

- **Three.js Documentation**: https://threejs.org/docs/
- **Examples**: https://threejs.org/examples/
- **Community**: https://discourse.threejs.org/

## Support

For issues or questions:
1. Check browser console for errors
2. Review the README.md for detailed documentation
3. Consult SCENE_DETAILS.md for technical specifications

Enjoy exploring your eco-friendly perfume boutique!
