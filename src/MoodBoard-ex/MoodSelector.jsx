import React from 'react';
function MoodSelector ({ onMoodSelect }) {
//const MoodSelector = ({ onMoodSelect }) => {
  const moods = [
    { label: "Heureux", value: "Heureux", color: "#ffeb3b", emoji: "😊" },
    { label: "Fatigué", value: "Fatigué", color: "#81d4fa", emoji: "😴" },
    { label: "Stressé", value: "Stressé", color: "#ef9a9a", emoji: "😰" },
    { label: "Motivé", value: "Motivé", color: "#a5d6a7", emoji: "😎" },
  ];

  return (
    <div className="mood-selector">
      {/* <h3>Choisissez votre humeur du jour :</h3> */}
      <div className="mood-buttons">
        {moods.map((mood, index) => (
          <button
            key={index}
            className="mood-button"
            onClick={() => onMoodSelect(mood)}
            style={{ 
              borderColor: mood.color,
              backgroundColor: `${mood.color}90`
            }}
          >
            <span style={{ fontSize: '18px' }}>{mood.emoji}</span>
            {mood.value}
          </button>
        ))}
      </div>
    </div>
  );
//};
};

export default MoodSelector;