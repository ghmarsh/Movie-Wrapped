// Copy this file to config.js and fill in your keys to run the page locally.
// config.js is git-ignored; the hosted site builds its own from GitHub Actions secrets.
window.WRAPPED_CONFIG = {
  name: '',          // your name for the title ("Grant's 2026 Wrapped"); editable on the page
  omdbKey: '',       // https://www.omdbapi.com/apikey.aspx (free: 1,000 requests/day)
  omdbDailyCap: 900, // stop calling OMDb after this many requests per day in this browser
  tmdbToken: '',     // TMDb API Read Access Token (preferred)
  tmdbKey: '',       // TMDb v3 API key (used if the token is blank)
};
