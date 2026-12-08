# Specification: 25x25 Simplified Mapping Data

## Overview
Create a 25x25 mapping data file following the same structure as `mapping1_10x10.json` with simplified configuration: 2 site types and 1 subsite per site.

## Structure Requirements

### File Format
- **Type**: JSON
- **Base structure**: Match the existing `mapping1_10x10.json` format
- **Output path**: `src/resources/mapping_25x25_simplified.json`

### Data Dimensions
- **Grid size**: 25×25 sites (625 total sites)
- **Rows**: 25
- **Columns**: 25 per row
- **Site types**: 2 types alternating
- **Subsites per site**: Exactly 1 subsite per site

### Site Types
Define 2 distinct site types in a **checkerboard pattern**:

1. **Type 1**: `site_1`
   - Pattern: Appear when (row + column) is even
   - Example positions: (0,0), (0,2), (1,1), (1,3), (2,0), etc.
   - NOSubs: 1

2. **Type 2**: `site_2`
   - Pattern: Appear when (row + column) is odd
   - Example positions: (0,1), (0,3), (1,0), (1,2), (2,1), etc.
   - NOSubs: 1

### Subsite Configuration
Each site contains exactly **1 subsite** with the following properties:

#### Base Properties (Always Present)
- **name**: `Dev1` (single device per site)
- **x**: Calculated based on grid position (e.g., `col * 2000`)
- **y**: Calculated based on grid position (e.g., `row * 2000`)
- **w**: `1900` (width)
- **h**: `1900` (height)

#### Data States
Subsites have two possible states:

**State 1: With Data** (`sel: 1`)
- **sel**: `1` (selected/measured)
- **Vf** (Forward Voltage): Random value between `2.6` and `3.7`
- **Ir600V** (Reverse Current): Random value between `1e-7` and `1e-5` (scientific notation)
- **Vbr** (Breakdown Voltage): Gaussian distribution centered at `1200` with standard deviation `100`, clipped to range `[10, 1500]`

**State 2: Empty/Unmeasured** (`sel: 0`)
- **sel**: `0` (not selected/no data)
- No electrical parameters (Vf, Ir600V, Vbr)

#### Distribution Pattern
- **With Data**: Exactly 610 sites (measured)
- **Empty**: Exactly 15 sites (unmeasured)
- **Distribution**: Randomly distributed across the 25×25 grid using seed-based generation for reproducibility

### JSON Structure Template

```json
{
  "product": "product_1",
  "Sample": "sample_2",
  "MeasurementId": "measurement_1",
  "Content": {
    "NOSitesX": 25,
    "NOSitesY": 25,
    "SiteWidth": 2000,
    "SiteHeight": 2000,
    "SiteX0": 0,
    "SiteY0": 0,
    "sites": [
      [
        // Row 0: Column 0 (siteA), Column 1 (siteB), ... Column 24
        {
          "name": "site_1",
          "sel": true,
          "NOSubs": 1,
          "subsites": [
            {
              "name": "Dev1",
              "x": 0,
              "y": 0,
              "w": 1900,
              "h": 1900,
              "sel": 1,
              "Vf": <random>,
              "Ir600V": <random>,
              "Vbr": <random>
            }
          ]
        },
        {
          "name": "site_2",
          "sel": true,
          "NOSubs": 1,
          "subsites": [
            {
              "name": "Dev1",
              "x": 2000,
              "y": 0,
              "w": 1900,
              "h": 1900,
              "sel": 0
              // No electrical parameters - empty/unmeasured site
            }
          ]
        }
        // ... continue for 25 columns (mix of sel: 1 with data and sel: 0 without data)
      ],
      // ... continue for 25 rows
    ]
  }
}
```

## Implementation Notes

### Coordinate System
- X-axis: Column index × 2000 pixels
- Y-axis: Row index × 2000 pixels
- Each subsite positioned at calculated (x, y) with 1900×1900 dimensions

### Data Generation
- Use seed-based random number generation for reproducible results
- Use checkerboard pattern for site type assignment: Type 1 when (row + column) is even, Type 2 when (row + column) is odd
- This creates a vertical and horizontal alternating pattern across the grid
- Randomly select exactly 15 sites to be empty (sel: 0) using the seed
- Generate random electrical properties within specified ranges
- Ensure all 625 sites are created with consistent structure

### Validation Checklist
- [ ] 25 rows created
- [ ] 25 sites per row (625 total)
- [ ] Each site has exactly 1 subsite
- [ ] Site names alternate between site_1 and site_2
- [ ] Coordinates calculated correctly
- [ ] Exactly 15 unmeasured sites (sel: 0) randomly distributed
- [ ] Exactly 610 measured sites (sel: 1) with electrical data
- [ ] Vbr values follow Gaussian distribution (μ=1200, σ=100)
- [ ] All values clipped to valid ranges
- [ ] JSON is valid and parseable
- [ ] File matches original structure format

## Differences from Original File
- Reduced from 16+ subsites per site → **1 subsite per site**
- Reduced site types → **2 types instead of multiple**
- Checkerboard alternating pattern → **Sites alternate vertically and horizontally**
- Mix of measured and unmeasured sites → **10-15 empty sites for realism**
- Vbr Gaussian distribution → **Centered at 1200V with σ=100**
