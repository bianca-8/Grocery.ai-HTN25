// Configuration file for GroceryMap App
// Keep this file in .gitignore to protect keys

// Gemini Config
window.CONFIG = {
  GEMINI_API_KEY: "AIzaSyBkZ8jTIC3oSgJ95gLckqiL5ayNkD4SS9s",
  GEMINI_API_URL: "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent"
};

// Auth0 Config
window.auth0Config = {
  domain: "dev-jwhkzfs8ux43filq.us.auth0.com",
  clientId: "sFURyrxH9LKVb6zoknLbqIXlbii1cnrs",
  authorizationParams: {
    redirect_uri: window.location.origin
  }
};
