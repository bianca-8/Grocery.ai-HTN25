# GroceryMap Setup Guide

## Quick Start (No API Key Required)

The application works out of the box with sample data and fallback functionality. Simply open `index.html` in your browser to start using GroceryMap immediately!

## Enhanced Features with Gemini API (Optional)

To unlock advanced AI features like intelligent quantity recommendations and enhanced chatbot responses, you can configure the Gemini API.

### Getting Your Gemini API Key

1. **Visit Google AI Studio**: Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. **Sign in** with your Google account
3. **Create API Key**: Click "Create API Key" and select your project
4. **Copy the key**: Save your API key securely

### Configuring the API Key

1. **Open the script.js file** in a text editor
2. **Find line 10** that contains:
   ```javascript
   const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
   ```
3. **Replace** `YOUR_GEMINI_API_KEY_HERE` with your actual API key:
   ```javascript
   const GEMINI_API_KEY = 'your-actual-api-key-here';
   ```
4. **Save the file**

### What the API Enables

With the Gemini API configured, you get:

- **Smart Quantity Recommendations**: AI determines typical purchase quantities for grocery items
- **Enhanced Chatbot**: More intelligent responses to grocery shopping questions
- **Better Product Matching**: Improved understanding of product variations and synonyms

### API Usage and Costs

- **Free Tier**: Google provides generous free usage limits for the Gemini API
- **Rate Limits**: The API has built-in rate limiting to prevent overuse
- **Fallback**: If the API is unavailable, the app automatically uses built-in data

### Security Notes

- **Never commit API keys** to version control
- **Use environment variables** in production deployments
- **Monitor usage** through the Google Cloud Console

## Alternative: Using Environment Variables (Advanced)

For production or shared development, you can use environment variables:

1. **Create a .env file** (not included in git):
   ```
   GEMINI_API_KEY=your-actual-api-key-here
   ```

2. **Modify script.js** to read from environment:
   ```javascript
   const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';
   ```

3. **Use a build tool** like Webpack or Vite to inject environment variables

## Troubleshooting

### API Not Working
- Check that your API key is correctly formatted
- Verify the key has the necessary permissions
- Check browser console for error messages

### Quota Exceeded
- Monitor your API usage in Google Cloud Console
- The app will automatically fall back to built-in data

### CORS Issues
- Gemini API supports browser requests
- If you encounter CORS issues, consider using a proxy server

## Development Setup

For local development with live reload:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.
