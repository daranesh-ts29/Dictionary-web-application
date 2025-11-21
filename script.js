// API Base URL
const API_BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

// DOM Elements
const wordInput = document.getElementById('wordInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Main search handler
async function handleSearch() {
    const word = wordInput.value.trim();
    
    if (!word) {
        showError('Please enter a word to search');
        return;
    }

    // Hide previous results and errors
    hideError();
    hideResults();
    showLoading();

    try {
        const data = await fetchWordData(word);
        displayResults(data);
    } catch (error) {
        showError(error.message || 'Failed to fetch word data. Please try again.');
    } finally {
        hideLoading();
    }
}

// Fetch word data from API
async function fetchWordData(word) {
    const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(word.toLowerCase())}`);
    
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error(`Word "${word}" not found. Please check the spelling and try again.`);
        } else if (response.status >= 500) {
            throw new Error('Server error. Please try again later.');
        } else {
            throw new Error('Failed to fetch word data. Please try again.');
        }
    }

    const data = await response.json();
    
    if (!data || data.length === 0) {
        throw new Error(`No data found for "${word}"`);
    }

    return data;
}

// Display results
function displayResults(data) {
    resultsContainer.innerHTML = '';
    
    data.forEach((entry, index) => {
        const card = createWordCard(entry, index);
        resultsContainer.appendChild(card);
    });

    showResults();
}

// Create word card element
function createWordCard(entry, index) {
    const card = document.createElement('div');
    card.className = 'word-card';

    // Word header with title, phonetic, and audio
    const header = document.createElement('div');
    header.className = 'word-header';

    const title = document.createElement('h2');
    title.className = 'word-title';
    title.textContent = entry.word;

    const phoneticDiv = document.createElement('div');
    phoneticDiv.className = 'phonetic';
    
    // Find phonetic text (can be in different places)
    const phoneticText = entry.phonetic || 
                         (entry.phonetics && entry.phonetics.length > 0 && entry.phonetics[0].text) || 
                         '';
    
    if (phoneticText) {
        phoneticDiv.textContent = phoneticText;
    }

    // Audio button
    const audioBtn = document.createElement('button');
    audioBtn.className = 'audio-btn';
    audioBtn.setAttribute('aria-label', 'Play pronunciation');
    audioBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';

    // Find audio URL
    const audioUrl = findAudioUrl(entry.phonetics);
    
    if (audioUrl) {
        audioBtn.addEventListener('click', () => playAudio(audioUrl));
    } else {
        audioBtn.disabled = true;
        audioBtn.style.opacity = '0.5';
        audioBtn.style.cursor = 'not-allowed';
    }

    header.appendChild(title);
    if (phoneticText) {
        header.appendChild(phoneticDiv);
    }
    header.appendChild(audioBtn);

    card.appendChild(header);

    // Meanings
    if (entry.meanings && entry.meanings.length > 0) {
        entry.meanings.forEach(meaning => {
            const meaningSection = createMeaningSection(meaning);
            card.appendChild(meaningSection);
        });
    }

    return card;
}

// Find audio URL from phonetics array
function findAudioUrl(phonetics) {
    if (!phonetics || phonetics.length === 0) {
        return null;
    }

    // Look for audio URL in phonetics
    for (const phonetic of phonetics) {
        if (phonetic.audio) {
            return phonetic.audio;
        }
    }

    return null;
}

// Play audio
function playAudio(audioUrl) {
    const audio = new Audio(audioUrl);
    audio.play().catch(error => {
        console.error('Error playing audio:', error);
        showError('Unable to play audio');
    });
}

// Create meaning section
function createMeaningSection(meaning) {
    const section = document.createElement('div');
    section.className = 'meaning-section';

    // Part of speech
    const pos = document.createElement('h3');
    pos.className = 'part-of-speech';
    pos.textContent = meaning.partOfSpeech || 'Unknown';
    section.appendChild(pos);

    // Definitions
    if (meaning.definitions && meaning.definitions.length > 0) {
        meaning.definitions.forEach((def, index) => {
            const definitionDiv = document.createElement('div');
            definitionDiv.className = 'definition';

            const definitionText = document.createElement('p');
            definitionText.className = 'definition-text';
            definitionText.textContent = `${index + 1}. ${def.definition}`;
            definitionDiv.appendChild(definitionText);

            // Example sentence
            if (def.example) {
                const example = document.createElement('p');
                example.className = 'example';
                example.textContent = `Example: "${def.example}"`;
                definitionDiv.appendChild(example);
            }

            section.appendChild(definitionDiv);
        });
    }

    // Synonyms
    if (meaning.synonyms && meaning.synonyms.length > 0) {
        const synonymsSection = document.createElement('div');
        synonymsSection.className = 'synonyms-section';

        const synonymsLabel = document.createElement('span');
        synonymsLabel.className = 'synonyms-label';
        synonymsLabel.textContent = 'Synonyms:';
        synonymsSection.appendChild(synonymsLabel);

        const synonymsList = document.createElement('div');
        synonymsList.className = 'synonyms-list';

        meaning.synonyms.forEach(synonym => {
            const synonymTag = document.createElement('span');
            synonymTag.className = 'synonym-tag';
            synonymTag.textContent = synonym;
            synonymTag.addEventListener('click', () => {
                wordInput.value = synonym;
                handleSearch();
            });
            synonymsList.appendChild(synonymTag);
        });

        synonymsSection.appendChild(synonymsList);
        section.appendChild(synonymsSection);
    }

    return section;
}

// Show/hide functions
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}

function showLoading() {
    loadingSpinner.classList.remove('hidden');
}

function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

function showResults() {
    resultsContainer.classList.remove('hidden');
}

function hideResults() {
    resultsContainer.classList.add('hidden');
}

