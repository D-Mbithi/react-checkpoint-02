import React from 'react';
import PlayerList from "./component/PlayerList.jsx";

function App() {
  return (
    <>
        <header className="bg-gray-900 text-white p-4 border-b">
            <h1 className="text-4xl font-extralight text-center my-5">Fifa Players Stats Card</h1>
        </header>
        <main>
            <PlayerList/>
        </main>
        <footer className="text-center p-4 mt-4 border-t">
            <p>&copy; 2025 Fifa players. All rights reserved.</p>
        </footer>
    </>
  )
}

export default App
