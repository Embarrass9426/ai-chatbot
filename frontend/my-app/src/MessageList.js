import React from 'react';

function MessageList({ messages, aiResponse }) {
  return (
    <div className="message-container">
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
      </div>
      <div className="ai-response">
        {aiResponse && (
          <div className="message ai">
            <div className="message-bubble">{aiResponse}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MessageList;
