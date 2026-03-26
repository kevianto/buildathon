# AgriSense AI – Smart Farming Assistant

AgriSense AI is a modern, AI-powered web platform that helps smallholder farmers diagnose crop problems, receive actionable farming advice, and improve productivity using simple natural language.

## Features

- **AI Crop Diagnosis**: Instant diagnosis, causes, solutions, and preventive measures.
- **Farmer Dashboard**: Clean, minimal interface for managing queries.
- **Multilingual Support**: English and Swahili support.
- **Demo Mode**: Pre-filled examples for quick demonstration.
- **Responsive Design**: Mobile-first approach for accessibility.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Motion
- **Backend**: Node.js, Express
- **AI**: Google Gemini API (Gemini 3 Flash)
- **Security**: Helmet, Rate Limiting, Input Sanitization

## Setup Instructions

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file based on `.env.example` and add your `GEMINI_API_KEY`.
4. **Run the development server**:
   ```bash
   npm run dev
   ```

## Deployment to Google Cloud Run

This application is container-ready.

1. **Build the Docker image**:
   ```bash
   docker build -t agrisense-ai .
   ```
2. **Push to Google Container Registry**:
   ```bash
   docker tag agrisense-ai gcr.io/[PROJECT_ID]/agrisense-ai
   docker push gcr.io/[PROJECT_ID]/agrisense-ai
   ```
3. **Deploy to Cloud Run**:
   ```bash
   gcloud run deploy agrisense-ai --image gcr.io/[PROJECT_ID]/agrisense-ai --platform managed
   ```
