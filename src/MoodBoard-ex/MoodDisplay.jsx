import React from 'react';
function MoodDisplay ({currentMood, onReset}) {
//const MoodDisplay = ({ currentMood, onReset }) => {
  const getDisplayStyle = () => {
    if (!currentMood) {
      return {
        background: 'linear-gradient(135deg, #a0a2a8ff 0%, #dedce0ff 100%)',
        color: 'white'
      };
    }
    
    return {
      backgroundColor: currentMood.color,
      color: '#333'
    };
  };

  return (
    <div className="mood-display" style={getDisplayStyle()}>
      <h2>
        Aujourd'hui, je me sens {currentMood ? currentMood.value : 'Aucune humeur'} 
        <span style={{ marginLeft: '10px', fontSize: '24px' }}>
          {currentMood ? currentMood.emoji : '😶 !'}
        </span>
      </h2>
      <button 
        className="control-button reset-button"
        onClick={onReset}
      >
        Reinitialiser 🔄
      </button>
    </div>
  );
//};
};

export default MoodDisplay;