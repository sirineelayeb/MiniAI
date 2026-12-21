# LearnAI – AI-Powered Applications

LearnAI is a project dedicated to exploring and building AI-powered applications using modern web technologies.

The repository currently contains **MiniAI**, an AI-powered conversational assistant built with React, NestJS, and Google's Gemini API. It provides an interactive chat experience and serves as a foundation for experimenting with AI integration into web applications.

## Project Structure

```text
LearnAI/
├── miniai-backend/       # NestJS backend and AI API
├── miniai-frontend/      # React frontend and user interface
└── README.md
```

## MiniAI Features

- Interactive AI-powered conversations.
- Natural language responses using Google Gemini.
- Markdown rendering for structured responses.
- Reusable React components.
- Modular backend architecture.
- AI monitoring and observability with Observe.

## Technologies

### Frontend

- React.js
- JavaScript
- Vite
- CSS
- Axios
- React Router
- React Markdown

### Backend

- Node.js
- NestJS
- TypeScript
- Google Gemini API
- Axios / REST API

### Monitoring

- Observe

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sirineelayeb/MiniAI.git
cd LearnAI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd miniai-backend
npm install
```

Create a `.env` file in the backend root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
OBSERVE_APP_KEY=your_observe_app_key
OBSERVE_APP_SECRET=your_observe_app_secret
```

Start the development server:

```bash
npm run start:dev
```

The backend will run at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd miniai-frontend
npm install
```

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:3000/chat
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## API Endpoint

MiniAI exposes a chat endpoint for sending messages and receiving AI-generated responses.

**Send a message**

```http
POST /chat
```

Request body:

```json
{
  "message": "Explain artificial intelligence in simple words."
}
```

Response:

```json
{
  "reply": "Artificial intelligence is..."
}
```

## Environment Variables

| Variable             | Application | Description                |
| -------------------- | ----------- | -------------------------- |
| `GEMINI_API_KEY`     | Backend     | Google Gemini API key      |
| `OBSERVE_APP_KEY`    | Backend     | Observe application key    |
| `OBSERVE_APP_SECRET` | Backend     | Observe application secret |
| `VITE_API_URL`       | Frontend    | Backend chat API URL       |

Never commit `.env` files or expose API keys and other sensitive credentials in the frontend.

## Project Vision

LearnAI aims to explore the development of reusable AI-powered solutions.

MiniAI is the first application in this initiative, with the long-term goal of making AI assistants easier to integrate into different web and mobile applications.

## Author

**Syrine Elayeb**

- GitHub: [@sirineelayeb](https://github.com/sirineelayeb)

---

_LearnAI – Exploring and building with Artificial Intelligence._
