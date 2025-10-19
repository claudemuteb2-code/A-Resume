document.addEventListener('DOMContentLoaded', () => {
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');

    async function getQuote() {
        try {
            const response = await fetch('https://stoic-quotes.com/api/quote');
            const data = await response.json();
            quoteText.textContent = data.text;
            quoteAuthor.textContent = `- ${data.author}`;
        } catch (error) {
            quoteText.textContent = 'Something went wrong. Please try again later.';
            console.error('Error fetching quote:', error);
        }
    }

    getQuote();
});