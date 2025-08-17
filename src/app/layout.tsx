import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Todo List App',
  description: 'A fully accessible todo list application built with Next.js 15 and React 19',
  keywords: ['todo', 'task', 'productivity', 'accessible', 'react', 'nextjs'],
  authors: [{ name: 'Todo App' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#2563eb',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {/* Skip navigation for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        
        <div className="app">
          <header className="app__header">
            <div className="container">
              <div className="header">
                <h1 className="header__title">
                  Todo List
                </h1>
              </div>
            </div>
          </header>

          <main 
            id="main-content" 
            className="app__main"
            role="main"
            aria-label="Todo list application"
          >
            <div className="container">
              {children}
            </div>
          </main>

          <footer className="app__footer">
            <div className="container">
              <p>
                Built with Next.js 15, React 19, and accessibility in mind
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
