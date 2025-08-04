import React, { useState } from 'react';

function NameInput() {
  // State to store the user's input
  const [name, setName] = useState('');
  // State to store the submitted name
  const [submittedName, setSubmittedName] = useState('');

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    setSubmittedName(name); // Store the current input value
    setName(''); // Clear the input field
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          // Controlled input: value comes from state
          onChange={(e) => setName(e.target.value)}
          // Update state whenever user types
          placeholder="Enter your name"
        />
        <button type="submit">Submit</button>
      </form>
      
      {submittedName && (
        <p>Hello, {submittedName}!</p>
        // Only show greeting if submittedName has a value
      )}
    </div>
  );
}

export default NameInput;
