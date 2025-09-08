import React from 'react';

function SystemPromptEditor({ value, onChange }) {
  return (
    <div className="system-prompt-container">
      <textarea
        className="system-prompt"
        // value is a controlled component
        // it reflects the current system prompt and updates on change
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Set system prompt..."
        rows={2}
      />
    </div>
  );
}

export default SystemPromptEditor;
