# Quick Start Guide - 3D Anatomy Viewer

## 🚀 Getting Started

Your 3D Anatomy Viewer application is now ready! Follow these simple steps:

### 1. First Time Setup
```bash
cd "/home/monkey/Body/male-anatomy-with-senses (1)"
npm install
```

### 2. Start the Application
```bash
npm start
```

The application will automatically open in your browser at **http://localhost:3000**

---

## 🎮 How to Use

### Mouse Controls
| Action | Control |
|--------|---------|
| **Rotate Model** | Left Click + Drag |
| **Pan View** | Right Click + Drag |
| **Zoom** | Mouse Scroll Wheel |
| **Select Body Part** | Click on any part |

### Button Controls (Right Panel)

#### Navigation (Top Section)
- **▲ ▼ ◀ ▶** - Rotate model in all directions
- **⌂** - Reset view to default

#### Zoom Controls
- **+** - Zoom In
- **−** - Zoom Out

#### Body Systems (Icons)
- 🧍 Full Body
- 🦴 Skeleton
- 💪 Muscular System
- 🫁 Digestive System
- ❤️ Circulatory System
- 🧠 Nervous System
- 🫁 Respiratory System
- 🫀 Organs

#### Information
- **📄** - Document viewer
- **ℹ️** - Information panel

---

## 💡 Features

✅ **Interactive 3D Model** - Full 360° rotation  
✅ **Click Detection** - Click any body part to see its name  
✅ **Multiple Controls** - Mouse and button-based navigation  
✅ **Zoom Functionality** - Get closer to details  
✅ **System Selector** - Quick access to different body systems  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Smooth Animations** - Professional UI/UX  

---

## 🛠️ Troubleshooting

### Issue: Model not loading
**Solution**: Check that the GLB file exists at:
```
/source/Male anatomy with senses.glb
```

### Issue: Page not opening
**Solution**: Make sure no other app is using port 3000, or the browser will open automatically

### Issue: Slow performance
**Solution**: 
- Close other browser tabs
- Update graphics drivers
- Use Chrome or Firefox for best performance

---

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome | ✅ Recommended |
| Firefox | ✅ Supported |
| Safari | ✅ Supported |
| Edge | ✅ Supported |

**Note**: WebGL must be enabled in your browser

---

## 🎯 Next Steps

1. **Customize**: Edit the body parts array in `Controller.js`
2. **Add More Systems**: Extend the system selector with more options
3. **Enhance Interactions**: Add tooltips, animations, or info panels
4. **Deploy**: Build for production with `npm run build`

---

## 📞 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Inspect browser console (F12) for error messages
- Ensure all files are in the correct locations

---

**Enjoy exploring the human anatomy in 3D! 🎉**
