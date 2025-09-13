import React, { useState } from 'react';

export default function TextForm(props) {
  const [text, setText] = useState('');

  const handleUpper = () => {
    setText(text.toUpperCase());
    props.showAlert('Converted to uppercase', 'success');
  };

  const handleLower = () => {
    setText(text.toLowerCase());
    props.showAlert('Converted to lowercase', 'success');
  };

  const handleClear = () => setText('');

  const handleChange = (e) => setText(e.target.value);

  return (
    <div style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
      <h1>{props.heading}</h1>
      <textarea
        className="form-control"
        value={text}
        onChange={handleChange}
        style={{ backgroundColor: props.mode === 'dark' ? '#495057' : 'white', color: props.mode === 'dark' ? 'white' : 'black' }}
        rows="8"
      ></textarea>
      <button className="btn btn-primary my-2" onClick={handleUpper}>Uppercase</button>
      <button className="btn btn-primary my-2 mx-2" onClick={handleLower}>Lowercase</button>
      <button className="btn btn-secondary my-2" onClick={handleClear}>Clear</button>
      <div className="my-3">
        <h2>Summary</h2>
        <p>{text.split(/\s+/).filter(t => t.length !== 0).length} words, {text.length} characters</p>
      </div>
    </div>
  );
}
