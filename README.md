# MentorBridge

A platform connecting mentees and mentors for paid 1:1 sessions.

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: Clerk
- **Payments**: Stripe Connect + Checkout
- **Real-time**: Socket.io
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Video**: Daily.co or Twilio Video
- **Email**: Resend
- **File Storage**: UploadThing

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- PostgreSQL database
- Clerk account
- Stripe account

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Set up environment variables:

   ```bash
   cp env.example .env.local
   ```

   Fill in your actual values for:
   - Database URL
   - Clerk keys
   - Stripe keys
   - Other service keys

4. Set up the database:

   ```bash
   pnpm db:generate
   pnpm db:push
   ```

5. Run the development server:
   ```bash
   pnpm dev
   ```

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
├── lib/                 # Utility functions
├── hooks/               # Custom React hooks
├── stores/              # Zustand state stores
├── types/               # TypeScript type definitions
└── styles/              # Global styles

prisma/
└── schema.prisma        # Database schema
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm type-check` - Run TypeScript type checking
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema to database
- `pnpm db:migrate` - Run database migrations
- `pnpm db:studio` - Open Prisma Studio

## Features

### MVP Features

- [x] Project setup and configuration
- [ ] User authentication with Clerk
- [ ] Mentor profile creation and management
- [ ] Mentor search and discovery
- [ ] Availability management
- [ ] Booking system with Stripe payments
- [ ] Real-time chat
- [ ] Video conferencing integration
- [ ] Review and rating system

### Future Enhancements

- Google Calendar sync
- Session recordings
- Packages/subscriptions
- Advanced analytics
- Mobile app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License
