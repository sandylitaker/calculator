// Joke API endpoints
const JOKE_API = 'https://official-joke-api.appspot.com';

// Get joke based on category
async function getJoke() {
    const category = document.getElementById('categorySelect').value;
    const loadingSpinner = document.getElementById('loadingSpinner');
    const jokeText = document.getElementById('jokeText');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');

    // Hide previous messages
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
    loadingSpinner.style.display = 'block';

    try {
        let url;

        if (category === 'any') {
            url = `${JOKE_API}/random_joke`;
        } else if (category === 'programming') {
            url = `${JOKE_API}/jokes/programming/random`;
        } else if (category === 'knock-knock') {
            url = `${JOKE_API}/jokes/knock-knock/random`;
        } else {
            url = `${JOKE_API}/random_joke`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Failed to fetch joke');
        }

        const data = await response.json();
        let joke = '';

        // Handle different response formats
        if (Array.isArray(data)) {
            const jokeObj = data[0];
            joke = jokeObj.setup ? `${jokeObj.setup}\n\n${jokeObj.punchline}` : jokeObj.joke;
        } else {
            joke = data.setup ? `${data.setup}\n\n${data.punchline}` : data.joke;
        }

        // Display the joke with animation
        jokeText.style.opacity = '0';
        jokeText.textContent = joke;
        setTimeout(() => {
            jokeText.style.opacity = '1';
        }, 50);

        loadingSpinner.style.display = 'none';
    } catch (error) {
        loadingSpinner.style.display = 'none';
        errorMessage.textContent = `Error: ${error.message}. Please try again!`;
        errorMessage.style.display = 'block';
        jokeText.textContent = 'Oops! Something went wrong. Please try again!';
    }
}

// Copy joke to clipboard
function copyJoke() {
    const jokeText = document.getElementById('jokeText').textContent;
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');

    if (jokeText === 'Click the button to get a random joke!' || jokeText.includes('Oops')) {
        errorMessage.textContent = 'No joke to copy yet!';
        errorMessage.style.display = 'block';
        return;
    }

    navigator.clipboard.writeText(jokeText).then(() => {
        errorMessage.style.display = 'none';
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 2000);
    }).catch(err => {
        errorMessage.textContent = 'Failed to copy to clipboard';
        errorMessage.style.display = 'block';
    });
}

// Add smooth transition to joke text
const jokeText = document.getElementById('jokeText');
jokeText.style.transition = 'opacity 0.3s ease';