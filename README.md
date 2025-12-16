# Next.js Base Project with ShadcnUI

A modern Next.js starter template with a comprehensive setup for building scalable web applications.

## Features

- ⚡ **Next.js 15** - React framework for production
- 🎨 **ShadcnUI** - High-quality, customizable components built with Radix UI and Tailwind CSS
- 🌐 **Internationalization** - Built-in i18n support with language switching
- 🔐 **Authentication** - Complete auth flow with login, register, and forgot password
- 📱 **Responsive Design** - Mobile-first approach with custom hooks for responsive behavior
- 🎯 **TypeScript** - Type safety throughout the application
- 📦 **State Management** - Global state management setup
- 🔄 **API Integration** - Axios setup with request/response interceptors
- 🎭 **Route Guards** - Protected routes and guest-only routes
- 🎨 **Custom Components** - Extensive library of reusable UI components
- 🎯 **Form Handling** - Form validation and handling utilities
- 🚀 **Feature-based Architecture** - Organized code structure for scalability

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:

```bash
git clone [repository-url]
```

2. Install dependencies:

```bash
pnpm install
```

3. Copy the environment file:

```bash
cp .env.example .env.local
```

4. Start the development server:

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
├── apis/               # API integration and types
├── app/                # Next.js app directory
│   └── [locale]/      # i18n route groups
├── components/         # Reusable UI components
│   └── ui/            # ShadcnUI components
├── configs/           # Configuration files
├── constant/          # Constants and environment variables
├── features/          # Feature-based modules
├── hooks/             # Custom React hooks
├── i18n/              # Internationalization setup
├── icons/             # Custom icon components
├── layouts/           # Layout components
├── lib/               # Utility functions
├── messages/          # Translation files
├── public/            # Static assets
├── services/          # Service layer
├── store/             # Global state management
└── types/             # TypeScript type definitions
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking

## Contributing

1. Create a feature branch from `master`
2. Commit your changes
3. Push your changes
4. Create a Pull Request

## License

This project is licensed under the MIT License.
