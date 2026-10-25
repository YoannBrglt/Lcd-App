import './App.css';

import { Routes, Route } from 'react-router-dom';
import { io } from "socket.io-client";

import Home from './pages/home';
import Creation from './pages/creation';
import EditButton from './pages/edit';
import Twitch from './pages/integrations/twitch';

function App() {
  const SOCKET_URL = "http://localhost:3000";
  const socketInstance = io(SOCKET_URL, {
    autoConnect: true, // Se connecte automatiquement au chargement
  });

  return (
    <div>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/creation" element={<Creation />} />
          <Route path="/edit/:id" element={<EditButton />} />

          <Route path="/integrations/twitch" element={<Twitch />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
