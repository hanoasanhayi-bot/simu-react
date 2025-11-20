import React from 'react';
function MoodHistory ({ moodHistory, onClearHistory }) {
//const MoodHistory = ({ moodHistory, onClearHistory }) => {
  return (
    <div className="mood-history">
      <h3>Historique des humeurs📊 </h3>
      
      <div className="history-items">
        {moodHistory.length > 0 ? (
          moodHistory.map((mood, index) => (
            <span
              key={index}
              className="history-item"
              style={{
                backgroundColor: mood.color,
                color: '#333'
              }}
            >
              <span style={{ fontSize: '16px' }}>{mood.emoji}</span>
              {mood.value}
            </span>
          ))
        ) : (
          <div className="empty-history">
            Aucune historique pour le moment.
          </div>
        )}
      </div>
      
      {moodHistory.length > 0 && (
        <div className="control-buttons">
          <button 
            className="control-button clear-button"
            onClick={onClearHistory}
          >
            Effacer l'historique🗑️ 
          </button>
        </div>
      )}
    </div>
  );
//};
};

export default MoodHistory;