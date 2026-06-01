import './App.css'
import { Outlet } from 'react-router-dom'

function App() {
    return (
        <div className="w-full min-h-screen p-0 m-0 bg-gray-50">
            <main className="w-full min-h-screen p-0 m-0">
                <Outlet />
            </main>
        </div>
    );
}


export default App
