import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', message = '' }) => {
  return (
    <div className={`confesso-spinner-container confesso-spinner-container--${size} proxask-spinner-container proxask-spinner-container--${size}`}>
      <div className={`confesso-spinner confesso-spinner--${size} proxask-spinner proxask-spinner--${size}`} role="status">
        <span className="sr-only">Loading...</span>
      </div>
      {message && <p className="confesso-spinner-message proxask-spinner-message">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
