# Dictionary-web-application

A responsive, modern dictionary web application that fetches word definitions, meanings, synonyms, examples, phonetics, and audio pronunciations from a public dictionary API.

## Features

- 🔍 Search for word meanings and definitions
- 📝 Display part of speech for each meaning
- 📚 Show multiple definitions with example sentences
- 🔊 Play audio pronunciation (when available)
- 🔤 Display phonetic spelling
- 🔗 Clickable synonyms for quick searches
- 📱 Fully responsive design
- ⚠️ Comprehensive error handling
- 🎨 Clean, modern card-based UI

## Files Structure

```
dictionary/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # API integration and functionality
└── README.md       # This file
```

## How to Run

### Option 1: Open Directly in Browser

1. Simply open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)
2. The app will work immediately - no server required!

### Option 2: Using a Local Server (Recommended)

For better development experience, use a local server:

#### Using Python (if installed):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

#### Using Node.js (if installed):
```bash
# Install http-server globally (one time)
npm install -g http-server

# Run the server
http-server -p 8000
```
Then open `http://localhost:8000` in your browser.

#### Using VS Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Usage

1. Enter a word in the search box
2. Click the search button or press Enter
3. View the results including:
   - Word title and phonetic spelling
   - Audio pronunciation button (if available)
   - Part of speech
   - Definitions with example sentences
   - Synonyms (clickable for quick searches)

## API Used

This app uses the [Free Dictionary API](https://dictionaryapi.dev/) - a free, open-source dictionary API that doesn't require an API key.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Edge (latest)
- Safari (latest)
- Any modern browser with ES6+ support

## Notes

- The app requires an active internet connection to fetch word data
- Audio pronunciation may not be available for all words
- Some words may have multiple meanings and parts of speech

## Error Handling

The app handles various error scenarios:
- Empty search input
- Word not found (404)
- Server errors (500+)
- Network errors
- Missing audio files

