import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import MainMenu from './components/menu/MainMenu';
import { CharacterSelect } from './components/menu/CharacterSelect';
import GameScreen from './components/game/GameScreen';
import GameOverScreen from './components/game/GameOverScreen';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/character-select" element={<CharacterSelect />} />
        <Route path="/game" element={<GameScreen />} />
        <Route path="/game-over" element={<GameOverScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
