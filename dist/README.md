# Human Body Anatomy - Distribution Package

This is the production-ready distribution of the Human Body Anatomy 3D visualization application.

## Features

- 3D interactive human anatomy model
- Multiple body systems (Male, Muscles, Bones, Nerves, Heart, Lungs, Digestive)
- Dark/Light mode toggle with localStorage persistence
- Responsive design (Desktop, Tablet, Mobile)
- Text-to-speech support for anatomy descriptions
- Touch-optimized controls

## Deployment

Simply upload all files in this folder to your web server. The application requires:

- A web server (Apache, Nginx, or any static file server)
- Modern web browser with WebGL support

## File Structure

```
dist/
├── index.html              # Main application file
├── css/                    # Stylesheets
│   ├── desktop.css        # Desktop styles with responsive breakpoints
│   └── mobile.css         # Mobile-specific styles
├── js/                     # JavaScript files
│   ├── bodydata.js        # Anatomy descriptions
│   ├── UCSCharacter.js    # 3D character controller
│   ├── controls/          # Three.js controls
│   └── libs/              # Third-party libraries
├── build/                  # Three.js library
├── images/                 # UI images and icons
├── models/                 # 3D model files
├── voices/                 # Text-to-speech voice data
├── robots.txt             # SEO configuration
└── sitemap.xml            # Site structure

```

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Performance Notes

- Optimized for instant button response
- Hardware acceleration enabled
- Mobile touch optimizations included
- Cache-busting enabled (CSS v8, Mobile CSS v3)

## License

See main project documentation for license information.
