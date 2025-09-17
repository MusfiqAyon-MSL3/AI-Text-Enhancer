# AI Text Enhancer

A powerful web application that enhances your text using AI capabilities. Improve grammar, adjust tone, enhance vocabulary, and more with just a few clicks.

## Features

- **Grammar Correction**: Fix common grammatical errors and spelling mistakes
- **Tone Adjustment**: Change the tone of your text (formal, casual, professional)
- **Vocabulary Enhancement**: Replace basic words with more sophisticated alternatives
- **Text Summarization**: Get concise summaries of longer texts
- **Multi-language Support**: Support for multiple languages
- **Dark/Light Mode**: Toggle between light and dark themes
- **History Management**: Save and manage your text enhancement history
- **Cross-platform**: Available for Windows, Mac, Linux, Android, and iOS

## Installation

### Web Version
1. Clone this repository or download the files
2. Open `index.html` in your web browser
3. Start enhancing your text!

### Desktop Application
Download the installer for your operating system from the [downloads](downloads/) folder:

- **Windows**: Run `ai-text-enhancer-setup.exe`
- **Mac**: Open `ai-text-enhancer.dmg` and drag the app to Applications
- **Linux**: Install `ai-text-enhancer.deb` using your package manager

### Mobile Application
- **Android**: Install `ai-text-enhancer.apk`
- **iOS**: Available on TestFlight (link provided in app)

## How to Create Installers

### For Windows
1. Install PyInstaller: `pip install pyinstaller`
2. Package your app: `pyinstaller --onefile --windowed --name ai-text-enhancer your_script.py`
3. The executable will be in the `dist` folder

### For Mac
1. Install PyInstaller: `pip install pyinstaller`
2. Create the app: `pyinstaller --onefile --windowed --name ai-text-enhancer your_script.py`
3. Use create-dmg to package: `create-dmg ai-text-enhancer.app`

### For Linux
1. Install PyInstaller: `pip install pyinstaller`
2. Build the app: `pyinstaller --onefile --name ai-text-enhancer your_script.py`
3. Create a .deb package using `dpkg-deb`

### For Android
1. Install Buildozer: `pip install buildozer`
2. Initialize: `buildozer init`
3. Build: `buildozer android debug`

### For iOS
1. Use Xcode to create an iOS project
2. Package using TestFlight for distribution

## File Structure
