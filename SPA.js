
const form = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
const savedWordsList = document.getElementById('savedWords');

let savedWords = [];
// Event listener for form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const word = searchInput.value.trim();
    if (!word) {
        displayError('Please enter a word to search.');
        return;
    }
    fetchWord(word);
});
// Function to fetch word data from the API
async function fetchWord(word) 
{ clearUI();
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!response.ok) {
            throw new Error('Word not found');
        }
        const data = await response.json();
        displayWord(data[0]);
    } catch (error) {
        displayError(error.message);
    }
}
// Function to display word data in the UI
function displayWord(wordData) 
{   const word = wordData.word;
    const phonetic = wordData.phonetic ||
    wordData.phonetics?.[0]?.text || "N/A";
    const meaning = wordData.meanings?.[0];
    const definition = meaning?.definitions?.[0];
    const audioUrl = wordData.phonetics?.find(p => p.audio)?.audio;
if (!meaning || !definition) 
    { displayError('No definition found for this word.');
        return;
    }
const example = definition.example ||"example not available";
// Update the result div with the word information
resultDiv.innerHTML = `
    <h2>${word}</h2>
    <p><strong>Pronunciation:</strong> ${phonetic}</p>
    ${audioUrl ? `<audio controls><source src="${audioUrl}" type="audio/mpeg"></audio>` : ''}

    <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
    <p><strong>Definition:</strong> ${definition.definition}</p>
    <p><strong>Example:</strong> ${example}</p>
    <button id="saveBtn">Save Word</button>`;

    document.getElementById('saveBtn').addEventListener('click', () => 
    { saveWord(word);
    });
}
// Function to save a word to the saved words list
function saveWord(word) 
{ if (!savedWords.includes(word)) {
        savedWords.push(word);
        updateSavedWords();
    }
}
// Function to update the saved words list in the UI
function updateSavedWords() 
{ savedWordsList.innerHTML = '';
    savedWords.forEach(word => {
        const li = document.createElement('li');
        li.textContent = word;
        savedWordsList.appendChild(li);
    });
    document.body.style.backgroundColor = savedWords.length > 0 ? '#f0f8ff' : '#fff';
}// Function to display error messages in the UI
    function displayError(message)
    {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
    }
    // Function to clear the result and error messages from the UI
function clearUI()
{
    resultDiv.innerHTML = '';
    errorDiv.classList.add('hidden');
}   