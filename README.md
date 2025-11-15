# Eco-Friendly Perfume Boutique - 3D Interactive Scene

A highly detailed, immersive 3D visualization of a serene eco-friendly perfume boutique nestled in a lush forest clearing, built with Three.js.

## Features

### Scene Overview
- **Golden Hour Lighting**: Warm, soft sunlight with realistic shadows and volumetric god rays
- **Biophilic Design**: Sustainable materials, living walls, and natural harmony
- **Interactive Environment**: Explore the boutique with intuitive camera controls

### Store Exterior
- Reclaimed wood and bamboo structure with thatched moss roof
- Living roof with moss and wildflowers
- Rustic wooden door with botanical carvings
- Large windows with vine frames
- Potted bonsai-style trees flanking entrance
- Gravel path with solar-powered lanterns
- Wild garden with ferns, wildflowers, and aromatic herbs

### Store Interior
- Polished bamboo flooring with embedded LED lights
- Living walls with vertical gardens (ferns, succulents, lavender, mint, jasmine)
- Exposed beam ceiling with hanging orchid planters
- Central perfume display with 12 unique bottle designs
- Consultation counter with natural wood finish
- Sampling/tasting nook with minimalist furniture
- Herb displays on wall-mounted shelves

### Environmental Details
- Dense forest with 100+ trees at varying distances
- Fallen logs with moss growth
- Distant waterfall with mist effects
- Meandering stream with pebbles
- Rocks, boulders, and mushrooms
- Atmospheric fog layers

### Particle Systems
1. **Dust/Pollen Particles**: 2000 floating particles with golden hour coloring
2. **Fireflies**: 50 glowing particles with pulsing animation
3. **Falling Leaves**: 100 leaves with realistic physics and spiral motion
4. **Light Shaft Particles**: 800 particles simulating sun rays

### Controls
- **Mouse Drag**: Rotate view
- **Scroll**: Zoom in/out
- **Right-click + Drag**: Pan camera
- **Double-click**: Reset to default view

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
/vercel/sandbox/
├── index.html              # Main HTML file with UI
├── package.json            # Project dependencies
├── src/
│   ├── main.js            # Main scene setup and animation loop
│   ├── lighting.js        # Golden hour lighting system
│   ├── storeExterior.js   # Boutique exterior architecture
│   ├── storeInterior.js   # Interior design and furnishings
│   ├── environment.js     # Forest, waterfall, stream, rocks
│   └── particles.js       # Particle systems (dust, fireflies, leaves)
└── README.md              # This file
```

## Technical Details

### Rendering
- **Renderer**: WebGL with antialiasing
- **Shadow Maps**: PCF Soft Shadows (2048x2048)
- **Tone Mapping**: ACES Filmic
- **Color Space**: sRGB
- **Fog**: Exponential fog for atmospheric depth

### Performance Optimizations
- Pixel ratio capped at 2x for performance
- Efficient geometry reuse
- Optimized particle systems
- Level-of-detail considerations for distant objects

### Color Palette
- Earthy greens: #2d5016, #3a5a2a, #4a7c2c
- Natural woods: #8b6f47, #654321, #a0826d
- Floral accents: #ff69b4, #9370db, #ffd700, #00ced1, #ff6347
- Sky/water: #87ceeb, #4682b4

## Customization

### Adjusting Time of Day
Modify the lighting colors in `src/lighting.js`:
```javascript
const directionalLight = new THREE.DirectionalLight(0xffa94d, 1.2); // Golden hour
```

### Adding More Perfume Bottles
In `src/storeInterior.js`, adjust `bottleCount` in the `createCentralDisplay` function.

### Changing Particle Density
Modify particle counts in `src/particles.js`:
```javascript
const particleCount = 2000; // Adjust for performance
```

### Fog Density
In `src/main.js`, adjust fog parameters:
```javascript
scene.fog = new THREE.FogExp2(0x6b8e5d, 0.015); // Second parameter is density
```

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires WebGL 2.0 support.

## Performance Notes

The scene is optimized for modern hardware but contains:
- 100+ 3D tree models
- 3000+ particle instances
- Real-time shadows
- Multiple light sources

For lower-end devices, consider:
- Reducing particle counts
- Disabling shadows
- Lowering shadow map resolution
- Reducing tree count in environment.js

## Credits

Built with:
- [Three.js](https://threejs.org/) - 3D graphics library
- [Vite](https://vitejs.dev/) - Build tool

## License

This project is for demonstration and educational purposes.

## Future Enhancements

- Audio system (birds chirping, water flowing, wind rustling)
- Animated door opening
- Interactive perfume bottles with info popups
- Day/night cycle
- Seasonal variations
- VR support
- Mobile touch controls optimization
