import { useState } from 'react';

const SOCIAL_WORDS = [
  'I', 'You', 'We', 'They', 'He', 'She', 'It', 'My', 'Your', 'Our', 'Me', 'Us',
  'Please', 'Thank you', 'Sorry', 'Yes', 'No', 'Maybe', 'Hello', 'Goodbye', 'Excuse me', 'Help',
  'Stop', 'Go', 'Here', 'There', 'This', 'That', 'These', 'Those', 'Who', 'What', 'Where',
  'When', 'Why', 'How', 'More', 'Less', 'All', 'Some', 'None', 'Again', 'Now', 'Later',
  'Today', 'Tomorrow', 'Yesterday', 'Morning', 'Afternoon', 'Night', 'Am', 'Is', 'Are',
  'Was', 'Were', 'Do', 'Did', 'Can', 'Cannot', 'Will', 'Would', 'Need', 'Like', 'To',
  'And', 'Or', 'Not', 'In', 'On', 'At', 'With', 'For', 'From',
];

const ACTION_WORDS = [
  'want', 'need', 'like', 'love', 'eat', 'drink', 'sleep', 'wake', 'sit', 'stand', 'walk',
  'run', 'go', 'come', 'open', 'close', 'turn', 'look', 'watch', 'listen', 'hear', 'talk',
  'say', 'tell', 'ask', 'answer', 'read', 'write', 'draw', 'play', 'work', 'study', 'learn',
  'teach', 'help', 'wait', 'start', 'finish', 'make', 'build', 'clean', 'wash', 'brush',
  'cook', 'cut', 'buy', 'pay', 'call', 'text', 'send', 'show', 'give', 'take', 'hold',
  'carry', 'move', 'stop', 'rest', 'breathe',
];

const NOUN_WORDS = [
  'Food', 'Water', 'Juice', 'Milk', 'Tea', 'Coffee', 'Breakfast', 'Lunch', 'Dinner', 'Snack',
  'Rice', 'Bread', 'Fruit', 'Apple', 'Banana', 'Egg', 'Soup', 'Medicine', 'Pain', 'Head',
  'Stomach', 'Hand', 'Leg', 'Body', 'Bathroom', 'Toilet', 'Shower', 'Bed', 'Pillow', 'Blanket',
  'Chair', 'Table', 'Phone', 'Computer', 'TV', 'Book', 'Pen', 'Paper', 'Bag', 'Clothes',
  'Shirt', 'Pants', 'Shoes', 'Jacket', 'Hat', 'Family', 'Mom', 'Dad', 'Brother', 'Sister',
  'Friend', 'Teacher', 'Doctor', 'Nurse', 'School', 'Home', 'Hospital', 'Store', 'Park',
  'Car', 'Bus', 'Bike', 'Room', 'Door', 'Window', 'Key', 'Money',
];

const FEELING_WORDS = [
  'Happy', 'Sad', 'Tired', 'Sleepy', 'Hungry', 'Thirsty', 'Cold', 'Hot', 'Good', 'Bad',
  'Okay', 'Sick', 'Painful', 'Scared', 'Worried', 'Calm', 'Excited', 'Bored', 'Angry',
  'Frustrated', 'Confused', 'Ready', 'Done', 'Safe', 'Unsafe', 'Alone', 'Lonely', 'Proud',
  'Embarrassed', 'Surprised', 'Interested', 'Uncomfortable', 'Comfortable', 'Better', 'Worse',
  'Strong', 'Weak', 'Nervous', 'Relaxed', 'Overwhelmed',
];

const PAGE_CONFIG = [
  { label: 'Social', words: SOCIAL_WORDS, category: 'social' },
  { label: 'Action', words: ACTION_WORDS, category: 'action' },
  { label: 'Noun', words: NOUN_WORDS, category: 'noun' },
  { label: 'Feeling', words: FEELING_WORDS, category: 'feeling' },
];

const CATEGORY_COLORS = {
  social: '#bcaf3b',
  action: '#2d4c2e',
  noun: '#45abff',
  feeling: '#9a0eb3',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [currentSentence, setCurrentSentence] = useState([]);
  const activePage = PAGE_CONFIG[currentPage] ?? PAGE_CONFIG[0];

  const handleSpeak = () => {
    if (currentSentence.length === 0) return;
    const textToSpeak = currentSentence.join(' ');
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Assistive Speech Prototype</h1>
      <div style={{ border: '2px solid #333', padding: '15px', minHeight: '50px', fontSize: '24px', marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
        {currentSentence.join(' ')}
      </div>
      <div style={{ marginBottom: '20px' }}>
        <button onClick={handleSpeak} style={{ padding: '10px 20px', fontSize: '18px', marginRight: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none' }}>Speak</button>
        <button onClick={() => setCurrentSentence([])} style={{ padding: '10px 20px', fontSize: '18px', backgroundColor: '#f44336', color: 'white', border: 'none' }}>Clear</button>
      </div>
      <div style={{ marginBottom: '15px' }}>
        {PAGE_CONFIG.map((page, index) => (
          <button
            key={page.label}
            id={`set_page_${index}`}
            onClick={() => setCurrentPage(index)}
            style={{
              padding: '10px 15px',
              marginRight: '5px',
              backgroundColor: currentPage === index ? '#0d47a1' : '#2196F3',
              color: 'white',
              border: 'none',
            }}
          >
            {page.label}
          </button>
        ))}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '15px' }}>
        {activePage.words.map((word, index) => (
          <button 
            key={index} 
            onClick={() => setCurrentSentence((prev) => [...prev, word])}
            style={{ 
              padding: '25px 10px', fontSize: '20px', fontWeight: 'bold', borderRadius: '8px', border: '1px solid #ccc',
              backgroundColor: CATEGORY_COLORS[activePage.category]
            }}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
