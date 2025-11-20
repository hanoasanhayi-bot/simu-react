import React, { useState } from 'react';
import MoodSelector from './MoodBoard-ex/MoodSelector';
import MoodDisplay from './MoodBoard-ex/MoodDisplay';
import MoodHistory from './MoodBoard-ex/MoodHistory';
import './MoodBoard-ex/MoodBoard.css';

function App() {
  const [currentMood, setCurrentMood] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood);
    setMoodHistory(prevHistory => [...prevHistory, mood]);
  };

  const handleResetMood = () => {
    setCurrentMood(null);
  };

  const handleClearHistory = () => {
    setMoodHistory([]);
  };

  return (
    <div className="mood-board">
      <h1> MoodBoard du jour🎨</h1>
      
      <MoodSelector onMoodSelect={handleMoodSelect} />
      
      <MoodDisplay 
        currentMood={currentMood} 
        onReset={handleResetMood}
      />
      
      <MoodHistory 
        moodHistory={moodHistory}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
}

export default App;