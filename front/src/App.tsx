import './App.css';

import { Routes, Route } from 'react-router-dom';

import Home from './pages/home';
import Creation from './pages/creation';
import EditButton from './pages/edit';
import Twitch from './pages/integrations/twitch';

function App() {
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
