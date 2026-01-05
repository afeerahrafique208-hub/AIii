# AI to Human Text Converter

A fully functional web application that converts AI-generated text into natural, human-like text. Ready for deployment on Vercel with a serverless Python backend.

## Features

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Fast Conversion**: Quick text processing with loading indicators
- **Copy to Clipboard**: Easy one-click copying of converted text
- **Character Counter**: Track input text length
- **Privacy-Focused**: Secure text processing
- **SEO Optimized**: Proper meta tags and descriptions
- **Vercel Ready**: Fully configured for serverless deployment

## Project Structure

```
/
├── index.html              # Main converter page
├── about.html              # About page
├── disclaimer.html         # Disclaimer page
├── privacy.html           # Privacy Policy page
├── style.css              # Stylesheet
├── script.js              # Frontend JavaScript
├── requirements.txt       # Python dependencies
├── vercel.json            # Vercel configuration
├── api/
│   └── convert.py         # Serverless Python function
└── README.md              # This file
```

## Quick Start (Vercel Deployment)

### 1. Prerequisites

- A Vercel account ([sign up here](https://vercel.com))
- OpenAI API key (optional, for better conversion quality)
- Git repository (GitHub, GitLab, or Bitbucket)

### 2. Deploy to Vercel

**Option A: Deploy via Vercel Dashboard**

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your repository
5. Vercel will automatically detect the Python function in `/api`
6. Add environment variable: `OPENAI_API_KEY` with your OpenAI API key
7. Click "Deploy"

**Option B: Deploy via Vercel CLI**

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variable:
   ```bash
   vercel env add OPENAI_API_KEY
   ```
   (Enter your OpenAI API key when prompted)

5. Redeploy to apply environment variable:
   ```bash
   vercel --prod
   ```

### 3. Configure Environment Variables

In your Vercel project settings:

1. Go to **Settings** → **Environment Variables**
2. Add `OPENAI_API_KEY` with your OpenAI API key value
3. Select all environments (Production, Preview, Development)
4. Redeploy your project

**Note**: Without an OpenAI API key, the tool will use a mock conversion function that performs basic text transformations.

## Local Development

### Prerequisites

- Python 3.9 or higher
- Node.js (for Vercel CLI, optional)

### Setup

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Create a `.env` file (for local testing):
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Run Vercel dev server:
   ```bash
   vercel dev
   ```

5. Open `http://localhost:3000` in your browser

## API Endpoint

### POST `/api/convert`

Convert AI-generated text to human-like text.

**Request:**
```json
{
  "text": "Your AI-generated text here"
}
```

**Response:**
```json
{
  "humanized_text": "Converted human-like text",
  "original_length": 100,
  "converted_length": 105
}
```

**Error Response:**
```json
{
  "error": "Error message here"
}
```

## Configuration

### With OpenAI API Key

1. Sign up at [OpenAI Platform](https://platform.openai.com/)
2. Get your API key from the [API Keys page](https://platform.openai.com/api-keys)
3. Add it as an environment variable in Vercel (see deployment steps above)

### Without OpenAI API Key

The application will work with a mock conversion function that performs basic text transformations. While functional, results will be better with an actual OpenAI API key.

## File Structure Details

- **`index.html`**: Main homepage with text converter interface
- **`about.html`**: About page with tool information
- **`disclaimer.html`**: Legal disclaimer
- **`privacy.html`**: Privacy policy
- **`style.css`**: All styling for the website
- **`script.js`**: Frontend JavaScript that calls `/api/convert`
- **`api/convert.py`**: Serverless Python function that processes text
- **`requirements.txt`**: Python dependencies (OpenAI SDK)
- **`vercel.json`**: Vercel configuration for Python runtime

## Troubleshooting

### Deployment Issues

- **Python function not working**: Ensure `requirements.txt` includes `openai>=1.0.0`
- **Environment variable not found**: Check that `OPENAI_API_KEY` is set in Vercel project settings
- **CORS errors**: The function already includes CORS headers

### API Issues

- **Conversion fails**: Check OpenAI API key is valid and has credits
- **Timeout errors**: Text might be too long (max 10,000 characters)
- **Mock conversion showing**: OpenAI API key not configured or invalid

### Local Development

- **Vercel dev not working**: Ensure Vercel CLI is installed and you're logged in
- **Import errors**: Install dependencies with `pip install -r requirements.txt`

## Customization

### Changing the OpenAI Model

Edit `api/convert.py` and change the model in `humanize_text_with_openai()`:
```python
model="gpt-3.5-turbo"  # Change to "gpt-4" or other models
```

### Adjusting Text Length Limit

Edit `api/convert.py` and change the limit:
```python
if len(text) > 10000:  # Change 10000 to your desired limit
```

### Styling

All styles are in `style.css`. Modify CSS variables in `:root` to change the color scheme.

## License

This project is provided as-is for educational and commercial use.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Vercel logs in the dashboard
3. Check browser console for frontend errors
4. Verify environment variables are set correctly
