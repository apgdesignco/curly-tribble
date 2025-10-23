# Cyber Scoreboard

An interactive, futuristic scoreboard with cyber-tech aesthetics, Excel data integration, and flashy animations. Perfect for gaming tournaments, competitions, or any head-to-head showdown.

## Features

- **Cyber-Tech Design**: Futuristic neon aesthetics with glowing effects, animated grids, and scan lines
- **Excel Integration**: Load data directly from Excel spreadsheets (.xlsx, .xls)
- **Head-to-Head Display**: Central VS section showing two competitors with stats and scores
- **Data Visualization**: Animated progress bars and metrics displays
- **Real-time Animations**:
  - Glitch effects
  - Rotating rings and frames
  - Pulsing glows
  - Typewriter text effects
  - Number counting animations
  - Scrolling stats ticker
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Quick Start

### 1. Open the Scoreboard

Simply open `index.html` in any modern web browser. The scoreboard will load with demo data.

### 2. Load Your Data

Click the **"LOAD DATA"** button and select your Excel file. The scoreboard will automatically update with your data.

## Excel File Format

Your Excel file should follow this structure:

| Column | Description | Example |
|--------|-------------|---------|
| A | Player 1 Name | CYBER WARRIOR |
| B | Player 1 Score | 8750 |
| C | Player 1 Wins | 42 |
| D | Player 1 Rank | S+ |
| E | Player 2 Name | DIGITAL HUNTER |
| F | Player 2 Score | 8250 |
| G | Player 2 Wins | 38 |
| H | Player 2 Rank | S |
| I onwards | Additional Metrics (pairs: value, max) | 87, 100 |

### Example Data Structure

```
Player1Name, Player1Score, Player1Wins, Player1Rank, Player2Name, Player2Score, Player2Wins, Player2Rank, AttackPower, AttackMax, Defense, DefenseMax...
CYBER WARRIOR, 8750, 42, S+, DIGITAL HUNTER, 8250, 38, S, 87, 100, 92, 100...
```

**Note**: The first row should contain headers. Each metric requires two columns: the value and the maximum value (for percentage calculation).

## Using the Template

A sample template file `template.csv` is included. You can:

1. Open `template.csv` in Excel or Google Sheets
2. Modify the data to match your competition
3. Save as `.xlsx` or `.xls`
4. Load into the scoreboard

## Integration with Your Website

### Standalone Page

Simply upload the entire `scoreboard` folder to your web server and link to `index.html`.

### Embedding in Existing Site

**Option 1: IFrame**
```html
<iframe src="/scoreboard/index.html" width="100%" height="900px" frameborder="0"></iframe>
```

**Option 2: Direct Integration**
1. Copy the contents of `index.html` (excluding `<html>`, `<head>`, `<body>` tags)
2. Include `scoreboard.css` in your page's `<head>`
3. Include the SheetJS library and `scoreboard.js` before your closing `</body>` tag

```html
<head>
    <link rel="stylesheet" href="/scoreboard/scoreboard.css">
</head>
<body>
    <!-- Your scoreboard HTML here -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script src="/scoreboard/scoreboard.js"></script>
</body>
```

## Customization

### Colors

Edit the CSS variables in `scoreboard.css`:

```css
:root {
    --neon-blue: #00f3ff;      /* Primary accent */
    --neon-pink: #ff006e;      /* Secondary accent */
    --neon-green: #00ff41;     /* Success/data color */
    --neon-purple: #bf00ff;    /* VS section color */
    --cyber-dark: #0a0e27;     /* Background */
    --cyber-darker: #050814;   /* Deeper background */
}
```

### Fonts

The scoreboard uses:
- **Orbitron**: Headers and display text
- **Rajdhani**: Body and stats text

Change fonts in the CSS:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');

body {
    font-family: 'YourFont', sans-serif;
}
```

### Animation Speed

Adjust animation durations in `scoreboard.css`:
- `@keyframes` sections control timing
- Most animations use 2-4 second cycles
- Reduce values for faster animations

### Metric Labels

Metric labels are automatically generated from your Excel headers. To customize:
- Use descriptive names in your Excel file's first row
- The JavaScript will convert them to uppercase with proper spacing

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE11: ❌ Not supported (use modern browser)

## File Structure

```
scoreboard/
├── index.html          # Main scoreboard page
├── scoreboard.css      # All styles and animations
├── scoreboard.js       # Data handling and interactions
├── template.csv        # Sample data template
└── README.md          # This file
```

## Technical Details

### Dependencies

- **SheetJS (xlsx)**: For reading Excel files
  - Loaded via CDN: `https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js`
  - No installation required

### Performance

- Smooth 60fps animations
- Optimized CSS transforms
- GPU-accelerated effects
- Minimal JavaScript overhead

## Tips for Best Results

1. **High Contrast Display**: Use a dark background for maximum neon effect
2. **Update Frequency**: Reload Excel data as often as needed - updates are instant
3. **Metric Count**: 4-8 metrics work best for visual balance
4. **Score Range**: Any numeric values work, but 4-5 digits display optimally
5. **Names**: Shorter names (1-3 words) fit best, but longer names will wrap

## Troubleshooting

**Data not loading?**
- Check that your Excel file matches the template format
- Ensure the first row contains headers
- Verify all numeric columns contain numbers, not text

**Animations stuttering?**
- Close other browser tabs
- Disable browser extensions
- Try a different browser (Chrome recommended)

**Display issues?**
- Clear browser cache
- Check that CSS and JS files are loading
- Verify file paths are correct

## Advanced Usage

### Programmatic Data Updates

You can update the scoreboard data via JavaScript:

```javascript
const scoreboard = new CyberScoreboard();

// Update with custom data
scoreboard.data = {
    left: {
        name: 'NEW PLAYER',
        score: 9999,
        wins: 50,
        rank: 'SSS'
    },
    right: { /* ... */ },
    metrics: [ /* ... */ ]
};

scoreboard.updateScoreboard();
```

### Real-time Updates

For live tournament integration, you can fetch data from an API:

```javascript
setInterval(async () => {
    const response = await fetch('/api/tournament-data');
    const data = await response.json();
    scoreboard.parseExcelData(data);
}, 5000); // Update every 5 seconds
```

## Credits

Created with:
- CSS3 animations and transforms
- Vanilla JavaScript (no frameworks)
- SheetJS for Excel parsing
- Google Fonts (Orbitron, Rajdhani)

## License

Free to use and modify for any purpose.

---

**Need help?** Open an issue or check the documentation above.

**Want to contribute?** Feel free to submit improvements!

Enjoy your cyber scoreboard! 🚀
