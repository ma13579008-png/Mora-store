# 3D Scene Technical Documentation

## Scene Specifications

### Overall Dimensions
- **Scene Space**: 200x200 units ground plane
- **Store Building**: 12x6x10 units (W x H x D)
- **Viewing Distance**: 10-80 units from center
- **Render Distance**: 1000 units

### Lighting Configuration

#### Golden Hour Implementation
The scene uses multiple light sources to achieve the golden hour effect:

1. **Directional Light (Sun)**
   - Color: #ffa94d (warm orange)
   - Intensity: 1.2
   - Position: (40, 35, 30)
   - Shadow map: 2048x2048
   - Animates subtly for dynamic effect

2. **Ambient Light**
   - Color: #ffd9a8 (soft peach)
   - Intensity: 0.4
   - Provides base illumination

3. **Hemisphere Light**
   - Sky color: #87ceeb (light blue)
   - Ground color: #4a6b3a (forest green)
   - Intensity: 0.6
   - Natural color blending

4. **Fill Light**
   - Color: #a8d5ff (cool blue)
   - Intensity: 0.3
   - Position: (-20, 15, -20)
   - Simulates sky reflection

5. **Point Lights**
   - Entrance light: Warm glow (#ffd4a3)
   - Solar lanterns: Golden (#ffd700)
   - Perfume bottle highlights: Various colors

6. **Volumetric Effects**
   - 5 god ray cones with additive blending
   - Opacity: 0.04-0.10
   - Height: 15 units
   - Creates light shaft atmosphere

### Store Architecture

#### Exterior Elements
```
Building Materials:
- Main structure: Reclaimed wood (#8b6f47)
- Bamboo columns: 4 posts, 0.15-0.18 radius
- Roof: Thatched moss (#5a7a4a)
- Door: Dark wood (#654321)
- Windows: 4 frames with glass panels

Decorative Features:
- 30 moss spheres on roof
- 20 wildflowers (pink, gold, purple, red)
- 50 garden wildflowers
- 30 ferns around perimeter
- 20 herb clusters
- 6 solar lanterns on path
```

#### Interior Layout (20x15 feet / 11x9 units)

**Zone 1: Central Display**
- Circular platform (2 unit radius)
- 12 perfume bottles in circular arrangement
- Bottle colors: pink, purple, gold, cyan, red, green, orchid, yellow
- Each bottle: 0.08-0.1 radius, 0.25 height
- Gold caps with metallic material
- Central flower arrangement

**Zone 2: Consultation Counter**
- Position: (-3, 0.5, -3.5)
- Dimensions: 3x1x0.8 units
- Includes register and decorative items

**Zone 3: Sampling Nook**
- Position: (3.5, 0, 2.5)
- Circular table: 0.6 radius
- 5 sample bottles in circle
- Single stool

**Zone 4: Living Walls**
- 2 walls at x = ±5.8
- Dimensions: 9x5 units
- Plant distribution:
  - 40 ferns (#2d5016)
  - 30 succulents (#4a7c2c)
  - 15 lavender plants (#9370db)
  - 15 mint plants (#90ee90)
  - 10 jasmine (#f0e68c)

**Zone 5: Ceiling Elements**
- 4 main beams + 3 cross beams
- 5 hanging planters with orchids
- Trailing vines from each planter

### Environmental Systems

#### Forest Generation
```javascript
Tree Distribution:
- Near ring (20-30 units): 30 trees, 12m height
- Mid ring (35-45 units): 40 trees, 15m height
- Far ring (50-60 units): 50 trees, 18m height
- Close trees (12-17 units): 20 small trees, 3-6m height

Each tree includes:
- Trunk with bark texture
- 3-layer canopy for depth
- 5 branches with realistic angles
- Shadow casting enabled
```

#### Water Features

**Waterfall**
- Position: (-40, 4, -50)
- Size: 3x8 units
- Material: Semi-transparent blue with emission
- Includes mist effect (2 unit radius sphere)
- Surrounded by 10 rocks

**Stream**
- 30 control points
- Meandering path using CatmullRomCurve3
- Tube radius: 0.6 units
- 50 pebbles along banks
- Colors: Multiple grays for variation

#### Ground Detail
```
Distributed Elements:
- 8 fallen logs (3-7 units length)
- 25 rocks/boulders (0.5-2 units)
- 30 mushrooms with caps
- 100 gravel pieces on path
- Terrain displacement: ±0.5 units using sine/cosine
```

### Particle Systems

#### 1. Dust/Pollen Particles
- Count: 2000
- Distribution: 80x20x80 unit volume
- Colors: Warm whites/yellows (golden hour)
- Size: 0.1-0.4 units
- Opacity: 0.3
- Behavior: Slow floating with sine wave motion

#### 2. Fireflies
- Count: 50
- Distribution: 5-20 unit radius, 0.5-3.5 height
- Colors: Yellow-green (#ffffxx to #xxff4d)
- Size: 0.2-0.5 units (pulsing)
- Opacity: 0.8
- Behavior: Gentle bobbing + size pulsing (3 Hz)

#### 3. Falling Leaves
- Count: 100
- Distribution: 40x25x40 unit volume
- Colors: Browns, oranges, yellow-greens
- Size: 0.2-0.5 units
- Opacity: 0.8
- Behavior:
  - Fall speed: -0.01 to -0.02 units/frame
  - Spiral motion
  - Wind drift
  - Reset when reaching ground

#### 4. Light Shaft Particles
- Count: 800
- Distribution: Cone from sun position
- Base: (20, 0, 15), radius 15
- Height: 0-15 units
- Colors: Golden sunlight (#ffff99 to #ffee66)
- Size: 0.1-0.3 units
- Opacity: 0.15
- Behavior: Slow vertical float

### Animation Systems

#### Per-Frame Updates
1. OrbitControls damping (0.05 factor)
2. Particle system rotations and movements
3. Firefly pulsing (size variation)
4. Leaf physics simulation
5. Sun position oscillation (±10 units)
6. Optional camera sway (disabled by default)

#### Performance Metrics
- Target FPS: 60
- Typical draw calls: ~500-800
- Triangle count: ~100,000-150,000
- Particle instances: 2,950 total

### Material Properties

#### Wood Materials
```javascript
{
  color: 0x8b6f47 to 0xa0826d,
  roughness: 0.5-0.9,
  metalness: 0.1-0.3,
  map: Procedural wood grain texture
}
```

#### Glass Materials
```javascript
{
  color: 0xaaddff,
  transparent: true,
  opacity: 0.3-0.7,
  transmission: 0.5-0.9,
  roughness: 0.1,
  thickness: 0.5
}
```

#### Foliage Materials
```javascript
{
  color: Various greens (#2d5016 to #4a7c2c),
  roughness: 0.9-1.0,
  metalness: 0,
  No transmission
}
```

#### Perfume Bottle Materials
```javascript
{
  color: Various vibrant hues,
  transparent: true,
  opacity: 0.7,
  roughness: 0.1,
  metalness: 0.3,
  transmission: 0.5,
  thickness: 0.5,
  clearcoat: 1.0
}
```

### Camera Configuration

#### Perspective Camera
- FOV: 60 degrees
- Aspect: Window ratio
- Near plane: 0.1 units
- Far plane: 1000 units
- Default position: (25, 15, 35)
- Look-at target: (0, 2, 0)

#### OrbitControls Constraints
- Min distance: 10 units
- Max distance: 80 units
- Max polar angle: ~85 degrees (PI/2.1)
- Damping: Enabled (0.05 factor)
- Pan: Enabled
- Zoom: Enabled
- Rotate: Enabled

### Shadow System

#### Configuration
- Type: PCFSoftShadowMap
- Main light shadow map: 2048x2048
- Point light shadow maps: 512x512
- Spot light shadow map: 1024x1024
- Camera bounds: ±50 units
- Near/far: 0.5-150 units
- Bias: -0.0001
- Normal bias: 0.02

#### Shadow Casters
- All building structures
- Trees and foliage
- Store interior furniture
- Decorative elements
- Columns and beams

#### Shadow Receivers
- Ground plane
- Building surfaces
- Floor planes
- Table surfaces

### Color Palette Reference

#### Natural Greens
- Dark forest: #2d5016
- Medium green: #3a5a2a
- Light green: #4a7c2c
- Moss: #3d5a2f
- Lime: #90ee90

#### Wood Tones
- Light wood: #d4a574
- Medium wood: #8b6f47
- Dark wood: #654321
- Rich wood: #a0826d
- Bamboo: #9aad7c

#### Floral Accents
- Pink: #ff69b4
- Purple: #9370db
- Gold: #ffd700
- Cyan: #00ced1
- Coral: #ff6347

#### Sky/Water
- Sky blue: #87ceeb
- Water blue: #4682b4
- Light blue: #add8e6

### File Size Estimates
- Total JavaScript: ~50KB minified
- Three.js library: ~600KB
- Total bundle: ~650KB
- No external textures/models required
- All geometry procedurally generated

### Browser Requirements
- WebGL 2.0
- ES6 Module support
- requestAnimationFrame API
- Canvas 2D for texture generation
- Pointer Events API
- ResizeObserver (optional)

### Optimization Recommendations

**For High Performance:**
- Reduce particle counts by 50%
- Lower shadow map resolution to 1024
- Disable secondary lights
- Reduce tree count in far ring
- Use simpler geometry for distant objects

**For Maximum Quality:**
- Increase shadow map to 4096
- Add more particle systems
- Enable anti-aliasing on shadows
- Add post-processing (bloom, SSAO)
- Increase tree density
