import React from 'react';

function MessageList({ messages, aiResponse }) {
  return (
    <div className="message-container">
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            <div className="message-bubble">{msg.text}</div>
          </div>
          // Mapping each message to a div with class based on sender (user or ai)
          // key is set to index for unique identification in the list
        ))}
      </div>
      <div className="ai-response">
        {aiResponse && (
          <div className="message ai">
            <div className="message-bubble">{aiResponse}</div>
          </div>
          // Conditionally rendering the AI response if it exists (&& aiResponse is truthy)
        )}
      </div>
    </div>
  );
}

export default MessageList;
