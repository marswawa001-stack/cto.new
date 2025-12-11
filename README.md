# Next.js 14 App Router + TypeScript + Tailwind CSS

A modern, fully-configured Next.js 14 application with App Router, TypeScript, and Tailwind CSS. This project includes a custom color palette, typography settings, strict ESLint/Prettier configurations, and a well-organized project structure.

## 🚀 Features

- **Next.js 14** with App Router for modern React development
- **TypeScript** with strict mode and path aliases configured
- **Tailwind CSS** v3.4 with custom color palette and typography
- **@tailwindcss/typography** for beautiful content styling
- **ESLint** with strict rules and Prettier integration
- **Custom components** and utility functions
- **Responsive design** with mobile-first approach
- **Path aliases** configured for clean imports (`@/*` → `./src/*`)

## 📁 Project Structure

```
src/
├── app/                    # App Router pages and layouts
│   ├── globals.css        # Global styles with Tailwind imports
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page component
├── components/            # Reusable React components
│   └── Button.tsx         # Example button component
└── lib/                   # Utility functions and helpers
    └── utils.ts           # Common utility functions
```

## 🛠️ Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 18.17 or later)
- **npm** (version 8 or later) or **yarn** (if you prefer yarn)

You can check your Node.js version by running:
```bash
node --version
```

## 🚀 Getting Started

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repo-url>
   cd nextjs-app-router-typescript-tailwind
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at http://localhost:3000 |
| `npm run build` | Build the application for production |
| `npm run start` | Start production server after build |
| `npm run lint` | Run ESLint to check code quality |
| `npm run type-check` | Run TypeScript type checking |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check if code is properly formatted |

### Available Scripts

- **Development**: `npm run dev` - Starts the Next.js development server with hot reloading
- **Build**: `npm run build` - Creates an optimized production build
- **Production Start**: `npm run start` - Starts the production server
- **Linting**: `npm run lint` - Runs ESLint with Next.js recommended rules
- **Type Checking**: `npm run type-check` - Runs TypeScript compiler without emitting files
- **Code Formatting**: `npm run format` - Formats all files with Prettier
- **Format Check**: `npm run format:check` - Checks if files are properly formatted

## 🎨 Customization

### Tailwind Configuration

The project includes a custom Tailwind configuration with:

- **Primary Color Palette**: Blue shades from 50-950
- **Secondary Color Palette**: Gray shades from 50-950
- **Accent Color Palette**: Amber/yellow shades from 50-950
- **Custom Fonts**: Inter for sans-serif, Fira Code for monospace
- **Typography Plugin**: Enhanced text styling

You can customize colors by editing `tailwind.config.ts`.

### Custom Components

The project includes example components in `src/components/`:
- **Button.tsx**: A customizable button component with variants and sizes

### Utility Functions

Common utility functions are available in `src/lib/utils.ts`:
- `formatDate()` - Format dates for display
- `truncateText()` - Truncate text to specified length
- `generateId()` - Generate random IDs
- `debounce()` - Debounce function for performance optimization

## 🔧 Configuration Files

- **tailwind.config.ts** - Tailwind CSS configuration
- **tsconfig.json** - TypeScript configuration with path aliases
- **eslint.config.mjs** - ESLint configuration with Prettier integration
- **.prettierrc.json** - Prettier code formatting rules
- **next.config.js** - Next.js configuration

## 🏗️ Build and Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Start Production Server

```bash
npm run start
```

### Deploy on Vercel

This project is optimized for deployment on [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

## 📝 Code Quality

This project uses strict linting and formatting rules:

- **ESLint**: Enforces code quality and consistency
- **Prettier**: Automatic code formatting
- **TypeScript**: Static type checking
- **Git Hooks**: Pre-commit hooks ensure code quality (if configured)

## 🎯 Best Practices

This project follows modern React and Next.js best practices:

- **App Router**: Uses Next.js 14 App Router for modern routing
- **Server Components**: Leverages React Server Components for performance
- **TypeScript**: Full type safety throughout the application
- **Component Structure**: Clean, reusable components with proper typing
- **CSS Organization**: Tailwind utilities with custom design system
- **Performance**: Optimized builds and lazy loading

## 🔍 Troubleshooting

### Common Issues

1. **Node.js Version**: Ensure you're using Node.js 18.17 or later
2. **Port 3000 in Use**: Change the port with `npm run dev -- -p 3001`
3. **TypeScript Errors**: Run `npm run type-check` to see detailed errors
4. **ESLint Issues**: Fix linting issues with `npm run lint -- --fix`

### Getting Help

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [ESLint Documentation](https://eslint.org/docs)

## 📄 License

This project is licensed under the MIT License.