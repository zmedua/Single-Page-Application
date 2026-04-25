const form = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
const savedWordsList = document.getElementById('savedWords');

let savedWords = [];

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const word = searchInput.value.trim();
    if (!word) {
        displayError('Please enter a word to search.');
        return;
    }
    fetchWord(word);
});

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

function displayWord(wordData) 
{   const word = wordData.word;
    const phonetic = wordData.phonetic || '';
    const meaning = wordData.meanings[0];
    const definition = meaning.definitions[0];

resultDiv.innerHTML = `
    <h2>${word}</h2>
    <p><strong>Pronunciation:</strong> ${phonetic}</p>
    <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
    <p><strong>Definition:</strong> ${definition.definition}</p>
    <p><strong>Example:</strong> ${definition.example || "N/A"}</p>
    <button id="saveBtn">Save Word</button>`;

    document.getElementById('saveBtn').addEventListener('click', () => 
    { saveWord(word);
    });
}

function saveWord(word) 
{ if (!savedWords.includes(word)) {
        savedWords.push(word);
        updateSavedWords();
    }
}

function updateSavedWords() 
{ savedWordsList.innerHTML = '';
    savedWords.forEach(word => {
        const li = document.createElement('li');
        li.textContent = word;
        savedWordsList.appendChild(li);
    });
    document.body.style.backgroundColor = savedWords.length > 0 ? '#f0f8ff' : '#fff';
}
    function displayError(message)
    {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
    }
function clearUI()
{
    resultDiv.innerHTML = '';
    errorDiv.classList.add('hidden');
}   