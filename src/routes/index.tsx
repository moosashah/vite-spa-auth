import { createFileRoute } from '@tanstack/react-router'
import logo from '../logo.svg'

export const Route = createFileRoute('/')({
    component: App,
})

function App() {
    return (
        <div className="text-center">
            <header className="min-h-screen flex flex-col items-center justify-center bg-[#282c34] text-white text-[calc(10px+2vmin)]">
                <img
                    src={logo}
                    className="h-[40vmin] pointer-events-none animate-[spin_20s_linear_infinite]"
                    alt="logo"
                />
                <h1 className="text-4xl font-bold mb-8">Welcome to Our SPA</h1>
                <p className="mb-8 text-lg">
                    A modern single-page application built with React and TanStack Router
                </p>
            </header>
        </div>
    )
}
