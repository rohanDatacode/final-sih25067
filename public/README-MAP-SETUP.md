# India Map Setup Guide

## Current Setup

The application is configured to use: `/india-map.svg`

I've created a temporary SVG India map for you. **You should replace it with a high-quality map image.**

---

## Option 1: Use Your Own Map Image (RECOMMENDED)

### Steps:

1. **Download a high-quality India map** from:
   - Google Images: Search "India map PNG transparent"
   - Wikimedia Commons: https://commons.wikimedia.org/wiki/Maps_of_India
   - Flaticon: https://www.flaticon.com/
   - FreePik: https://www.freepik.com/

2. **Save your map image** in this folder (`public/`) with one of these names:
   - `india-map.png` (PNG format - recommended for transparency)
   - `india-map.jpg` (JPG format)
   - `india-map.svg` (SVG format - best for scaling)

3. **If using JPG instead of PNG**, update the file path:
   - Open: `src/pages/PollutionMap.tsx`
   - Line 294: Change `"/india-map.svg"` to `"/india-map.jpg"`

---

## Recommended Image Specifications

| Property | Recommendation |
|----------|---------------|
| **Format** | PNG (with transparency) or SVG |
| **Resolution** | 1200x1500 pixels minimum |
| **Aspect Ratio** | Portrait (India's natural shape) |
| **Background** | Transparent or light colored |
| **Style** | Political outline, satellite view, or topographic |
| **File Size** | Under 2MB for fast loading |

---

## Option 2: Keep the Provided SVG

The included `india-map.svg` is a basic vector outline of India that will work, but a professional map image will look much better.

---

## Adjusting Hotspot Positions

The city markers are positioned using percentage coordinates. If your map has different proportions, you may need to adjust them:

1. Open: `src/pages/PollutionMap.tsx`
2. Find the `locations` array (lines 30-210)
3. Adjust `mapX` and `mapY` values for each city:
   - `mapX`: Horizontal position (0-100%)
   - `mapY`: Vertical position (0-100%)

Example:
```typescript
{
  id: 1,
  name: 'Delhi NCR',
  mapX: 52,  // 52% from left
  mapY: 28,  // 28% from top
  // ... other properties
}
```

---

## Testing Your Map

1. Place your image in the `public/` folder
2. Rename it to match the configured name
3. Run the development server: `npm run dev`
4. Navigate to the Map page
5. Toggle between 2D and AR/VR modes to see the effect

---

## Map Recommendations by Source

### Google Maps Screenshot
- Zoom to show entire India
- Use terrain or satellite view
- Take screenshot at high resolution
- Crop to remove UI elements

### Wikimedia Commons
Search for: "India political map"
- High resolution available
- Multiple styles available
- Free to use
- Attribution may be required

### Government Sources
- Survey of India: https://www.surveyofindia.gov.in/
- Official, accurate boundaries
- May require permissions for commercial use

---

## Troubleshooting

**Image not showing:**
- Check file name matches exactly (case-sensitive)
- Ensure file is in `public/` folder
- Clear browser cache and refresh
- Check browser console for errors

**Hotspots in wrong positions:**
- Your map may have different proportions
- Adjust `mapX` and `mapY` values in the code
- Start with major cities and work outward

**Image too large/slow:**
- Compress using tinypng.com or similar
- Resize to recommended dimensions
- Consider using WebP format

---

## Current City Coordinates

The app includes these 15 cities with real GPS coordinates:

1. Delhi NCR (28.7041°N, 77.1025°E)
2. Mumbai (19.0760°N, 72.8777°E)
3. Kolkata (22.5726°N, 88.3639°E)
4. Chennai (13.0827°N, 80.2707°E)
5. Bangalore (12.9716°N, 77.5946°E)
6. Hyderabad (17.3850°N, 78.4867°E)
7. Ahmedabad (23.0225°N, 72.5714°E)
8. Pune (18.5204°N, 73.8567°E)
9. Jaipur (26.9124°N, 75.7873°E)
10. Lucknow (26.8467°N, 80.9462°E)
11. Surat (21.1702°N, 72.8311°E)
12. Bhopal (23.2599°N, 77.4126°E)
13. Kochi (9.9312°N, 76.2673°E)
14. Patna (25.5941°N, 85.1376°E)
15. Visakhapatnam (17.6869°N, 83.2185°E)
