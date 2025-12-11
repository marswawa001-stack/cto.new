import Link from "next/link";
import { Button } from "@/components/Button";
import { formatDate, truncateText } from "@/lib/utils";

export default function Home() {
  const currentDate = new Date();
  const longText = "This is a long text that will be truncated to demonstrate the utility function.";
  const truncatedText = truncateText(longText, 30);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container">
          <nav className="flex items-center justify-between py-6">
            <h1 className="text-2xl font-bold text-primary-600">
              Next.js 14 + TypeScript + Tailwind
            </h1>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                Docs
              </Link>
              <Link
                href="#"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                Components
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to Your New Next.js App
          </h1>
          <p className="text-xl text-gray-600 mb-8 text-balance">
            This project is bootstrapped with Next.js 14, App Router, TypeScript, 
            and Tailwind CSS. It includes a custom color palette, typography settings, 
            and strict ESLint/Prettier configurations.
          </p>
          
          {/* Utility Functions Demo */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 text-left">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Utility Functions Demo
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Current Date:</p>
                <p className="text-gray-900">{formatDate(currentDate)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Truncated Text:</p>
                <p className="text-gray-900">“{truncatedText}”</p>
              </div>
            </div>
          </div>

          {/* Button Variants Demo */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 text-left">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Button Component Variants
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button size="sm" variant="primary">Small Button</Button>
              <Button size="lg" variant="primary">Large Button</Button>
              <Button disabled>Disabled Button</Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                App Router
              </h3>
              <p className="text-gray-600">
                Latest Next.js 14 App Router with optimized performance and modern routing.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                TypeScript
              </h3>
              <p className="text-gray-600">
                Full TypeScript support with strict mode and path aliases configured.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Tailwind CSS
              </h3>
              <p className="text-gray-600">
                Custom color palette, typography, and component utilities with @tailwindcss/typography.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg">
                Read Documentation
              </Button>
            </a>
            <a 
              href="https://tailwindcss.com/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="secondary">
                Tailwind Docs
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to build something amazing?</h2>
          <p className="text-gray-300 mb-6">
            Start by modifying the components and pages in the src/ directory.
          </p>
          <Link 
            href="https://github.com/vercel/next.js"
            className="text-primary-400 hover:text-primary-300 underline"
            target="_blank"
          >
            Check out Next.js on GitHub
          </Link>
        </div>
      </footer>
    </div>
  );
}
