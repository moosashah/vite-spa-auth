import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">About Our App</h1>
      <div className="space-y-4 text-lg">
        <p>
          Welcome to our modern single-page application built with React and TanStack Router.
          This application demonstrates best practices in modern web development.
        </p>
        <div className="bg-gray-100 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-3">Technologies Used</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>React 19 with TypeScript</li>
            <li>TanStack Router for navigation</li>
            <li>TanStack Query for data fetching</li>
            <li>Vite for fast development</li>
            <li>Tailwind CSS for styling</li>
          </ul>
        </div>
        <div className="bg-blue-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-3">Features</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Client-side routing</li>
            <li>Code splitting</li>
            <li>Development tools integration</li>
            <li>Type-safe navigation</li>
          </ul>
        </div>
      </div>
    </div>
  )
}