# Counter App

A simple and elegant counter application built with Vite and vanilla JavaScript.

## Features

- ➕ Increment counter
- ➖ Decrement counter  
- 🔄 Reset counter to zero
- ⌨️ Keyboard shortcuts (Arrow keys, +/-, R for reset)
- 🎨 Beautiful gradient UI with animations
- 📱 Responsive design for mobile devices
- 🎯 Color-coded display (green for positive, red for negative, blue for zero)

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Usage

- Click the **+** button or press **↑** / **+** to increment
- Click the **-** button or press **↓** / **-** to decrement  
- Click **Reset** or press **R** to reset to zero
- The counter changes color based on the value (positive/negative/zero)

## Technologies Used

- **Vite** - Fast build tool and development server
- **JavaScript (ES6+)** - Modern JavaScript features
- **CSS3** - Animations, gradients, and responsive design
- **HTML5** - Semantic markup

## Project Structure

```
├── index.html          # Main HTML file
├── src/
│   ├── main.js         # JavaScript application logic
│   └── style.css       # CSS styles and animations
├── public/
│   └── favicon.svg     # App icon
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md          # This file
```
