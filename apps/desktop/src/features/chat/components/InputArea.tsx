import React, { useRef } from 'react';
import { Mic, Send } from 'lucide-react';
import './InputArea.css';

export const InputArea: React.FC = () => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  };

  return (
    <div className="input-area-container">
      <div className="input-box">
        <textarea
          ref={textareaRef}
          className="text-input"
          placeholder="Ask Zanovent anything..."
          rows={1}
          onInput={handleInput}
        />
        <div className="input-actions">
          <button className="btn-action" title="Voice Input">
            <Mic size={18} />
          </button>
          <button className="btn-action btn-primary" title="Send Message">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};