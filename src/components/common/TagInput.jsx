import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import './TagInput.css';

const TagInput = ({ tags, onChange, suggestions = [], placeholder = "輸入標籤後按 Enter" }) => {
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = inputValue.trim().replace(/^,+|,+$/g, '');
      if (newTag && !tags.includes(newTag)) {
        onChange([...tags, newTag]);
      }
      setInputValue('');
    } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  const removeTag = (indexToRemove) => {
    onChange(tags.filter((_, i) => i !== indexToRemove));
  };

  const handleSuggestionClick = (suggestion) => {
    if (!tags.includes(suggestion)) {
      onChange([...tags, suggestion]);
    }
    setInputValue('');
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const availableSuggestions = suggestions
    .filter(s => !tags.includes(s))
    .filter(s => s.toLowerCase().includes(inputValue.toLowerCase()));

  return (
    <div className="tag-input-container" ref={containerRef}>
      {tags.map((tag, index) => (
        <span key={index} className="tag-item">
          {tag}
          <button type="button" onClick={() => removeTag(index)} className="tag-remove-btn">
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        type="text"
        className="tag-input-field"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        placeholder={tags.length === 0 ? placeholder : ""}
      />
      {isFocused && availableSuggestions.length > 0 && (
        <div className="tag-suggestions-dropdown">
          {availableSuggestions.map((suggestion, index) => (
            <div 
              key={index} 
              className="tag-suggestion-item"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagInput;
