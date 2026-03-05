# CreatorAI Tools

A suite of 10 AI-powered tools for YouTubers and short-form content creators.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion
- **Backend:** Node.js (Express for dev, Serverless for Prod), Google Gemini API
- **Deployment:** Vercel ready

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000)

## Vercel Deployment

This project is structured to be deployed directly to Vercel.

1.  Push your code to a GitHub repository.
2.  Import the project in Vercel.
3.  Add your `GEMINI_API_KEY` in the Vercel Environment Variables settings.
4.  Deploy!

The `api/generate.ts` file will be automatically picked up by Vercel as a Serverless Function.

## Project Structure

- `/src` - Frontend React application
- `/api` - Serverless functions (Vercel compatible)
- `server.ts` - Express server for local development and container deployment
