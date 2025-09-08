import React, { useState } from 'react';

function ChatInput({ onSend }) {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Prevents the default form submission behavior which would refresh the page
    if (inputText.trim()) {
      onSend(inputText);
      setInputText('');
    }
  };

  return (
    <div className="chat-container">
      <form onSubmit={handleSubmit}>
        <div className="input-row">
          <textarea
            className="chat-input"
            value={inputText}
            onChange={e => {
              setInputText(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = e.target.scrollHeight + 'px';
              // This dynamically adjusts the height of the textarea based on content by passing e.target.value to setInputText to let React manage the state
            }}
            placeholder="Type your message..."
            rows={1}
            style={{overflow: 'hidden'}}
          />
          <button type="submit" id="send-button">
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatInput;
