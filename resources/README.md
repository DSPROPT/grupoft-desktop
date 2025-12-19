# Resources Folder

Place your application icons here:

## Required Files

1. **icon.png** - PNG icon (512x512 pixels recommended)
   - Used for: Linux, system tray, notifications
   - Copy from: `/public/icon.png`

2. **icon.ico** - Windows icon
   - Used for: Windows executable and installer
   - Create from: Convert icon.png to .ico format
   - Recommended sizes included: 16x16, 32x32, 48x48, 64x64, 128x128, 256x256

3. **icon.icns** - macOS icon (optional, only for macOS builds)
   - Used for: macOS application
   - Create from: Convert icon.png to .icns format

## How to Create Icons

### PNG to ICO (Windows)
1. Go to https://convertio.co/png-ico/ or https://icoconvert.com/
2. Upload your 512x512 PNG
3. Select multiple sizes (16, 32, 48, 64, 128, 256)
4. Download the .ico file

### PNG to ICNS (macOS)
1. Use macOS built-in `iconutil` command
2. Or use online converter: https://cloudconvert.com/png-to-icns

## Quick Setup

Copy the existing icon from your project:

```bash
cp ../public/icon.png ./icon.png
```

Then convert to .ico for Windows builds.
