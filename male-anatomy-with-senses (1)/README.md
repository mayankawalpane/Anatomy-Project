# 3D Human Anatomy Viewer

An interactive 3D anatomy viewer built with React and Three.js that allows users to explore the human body in 3D.

## Features

- **3D Model Viewing**: Display a detailed 3D anatomy model with realistic textures
- **Interactive Controls**: 
  - Mouse controls for rotation, zoom, and pan
  - Button-based navigation controls
  - Zoom in/out buttons
- **Body Part Selection**: Click on any body part to see its name
- **System Navigation**: Quick access buttons for different body systems
- **Responsive Design**: Works on desktop and mobile devices

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000)

## Building for Production

Create an optimized production build:
```bash
npm run build
```

## Usage

### Mouse Controls
- **Left Click + Drag**: Rotate the model
- **Right Click + Drag**: Pan the view
- **Scroll Wheel**: Zoom in/out
- **Click on Body Parts**: Display the name of the selected part

### Button Controls
- **Arrow Buttons** (▲▼◀▶): Rotate the model in different directions
- **Home Button** (⌂): Reset the view to default position
- **+ / − Buttons**: Zoom in and out
- **System Icons**: Select different body systems (skeleton, muscles, organs, etc.)

## Project Structure

```
male-anatomy-with-senses (1)/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AnatomyViewer.js      # 3D viewer component
│   │   ├── AnatomyViewer.css     # Viewer styles
│   │   ├── Controller.js          # Control panel component
│   │   └── Controller.css         # Controller styles
│   ├── App.js                     # Main application component
│   ├── App.css                    # Main styles
│   ├── index.js                   # Application entry point
│   └── index.css                  # Global styles
├── source/
│   └── Male anatomy with senses.glb  # 3D model file
├── textures/                      # Model textures
├── package.json
└── README.md
```

## Technologies Used

- **React**: Frontend framework
- **React Three Fiber**: React renderer for Three.js
- **Three.js**: 3D graphics library
- **@react-three/drei**: Useful helpers for React Three Fiber
- **GLTF/GLB**: 3D model format

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

WebGL support is required.

## Troubleshooting

### Model not loading
- Ensure the GLB file is in the correct path: `/source/Male anatomy with senses.glb`
- Check browser console for errors
- Make sure you're running the app with `npm start`

### Performance issues
- Close other browser tabs
- Update your graphics drivers
- Try reducing the zoom level
- Use a more powerful device if possible

## License

This project is for educational purposes.
