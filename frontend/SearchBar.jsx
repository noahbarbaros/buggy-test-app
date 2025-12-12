import React, { useState } from 'react';

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    // BUG: No input sanitization - XSS vulnerability!
    const response = await fetch(`/api/search?q=${searchTerm}`);
    const data = await response.json();
    setResults(data);
  };

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <button onClick={handleSearch}>Search</button>

      {/* CRITICAL BUG: Rendering unsanitized HTML - XSS VULNERABILITY! */}
      <div dangerouslySetInnerHTML={{ __html: results.map(r => r.content).join('') }} />
      
      {/* BUG: Also vulnerable in regular render */}
      {results.map((result, i) => (
        <div key={i}>
          {/* BUG: Displaying user input without escaping */}
          <h3>{result.title}</h3>
          <p dangerouslySetInnerHTML={{ __html: result.description }} />
        </div>
      ))}
    </div>
  );
}

export default SearchBar;

