# AI Conversation Simulator

An AI-powered application for practicing difficult conversations through voice interaction, featuring real-time speech processing and personalized feedback.

## Features

- 🎙️ **Voice-based conversations** with AI personas
- 🎭 **Multiple scenarios** (salary negotiations, customer complaints, feedback delivery)
- 🔊 **Real-time speech-to-text and text-to-speech**
- 📊 **Post-conversation analytics and feedback**
- 📈 **Progress tracking** and conversation history
- 💳 **Freemium monetization** with subscription plans

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Prisma ORM
- **Database**: PostgreSQL
- **AI Services**:
  - OpenAI Whisper (Speech-to-Text)
  - Claude 3.5 Sonnet / GPT-4 (Conversation AI)
  - ElevenLabs (Text-to-Speech)
- **Real-time**: Socket.io
- **Authentication**: NextAuth.js
- **Payments**: Stripe

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- API keys for OpenAI, ElevenLabs, and optionally Anthropic

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ai-conversation-simulator.git
cd ai-conversation-simulator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your database:
```bash
npx prisma migrate dev
npx prisma generate
```

5. Seed the database with initial scenarios:
```bash
npm run seed
```

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
ai-conversation-simulator/
├── app/                    # Next.js app router pages
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── scenarios/        # Scenario selection components
│   ├── conversation/     # Conversation interface
│   ├── feedback/         # Feedback and analytics
│   └── auth/            # Authentication components
├── lib/                   # Core business logic
│   ├── api/             # API client functions
│   ├── db/              # Database utilities
│   ├── services/        # External service integrations
│   └── utils/           # Helper functions
├── prisma/               # Database schema and migrations
├── public/               # Static assets
├── types/                # TypeScript type definitions
└── hooks/                # Custom React hooks
```

## API Endpoints

- `/api/auth/*` - Authentication endpoints
- `/api/scenarios` - Scenario management
- `/api/conversations` - Conversation management
- `/api/speech/stt` - Speech-to-text processing
- `/api/speech/tts` - Text-to-speech generation
- `/api/feedback` - Feedback generation and retrieval
- `/api/subscription` - Subscription management

## Development Workflow

### Running Tests
```bash
npm run test
npm run test:e2e
```

### Building for Production
```bash
npm run build
npm run start
```

### Database Management
```bash
npx prisma studio    # Open Prisma Studio
npx prisma migrate dev  # Run migrations
npx prisma generate    # Generate Prisma Client
```

## Deployment

The application can be deployed to various platforms:

- **Vercel** (recommended for Next.js)
- **Railway** (for full-stack deployment)
- **AWS/GCP/Azure** (for enterprise deployment)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For questions and support, please open an issue in the GitHub repository.
