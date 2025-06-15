import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

const SearchBar = ({ onSearch, onClear }) => {
    const [input, setInput] = useState('');

    const handleChange = (value) => {
        setInput(value);
        onSearch(value);
    };

    return (
        <div className='input-wrapper input-label'>
            <FaSearch id='search-icon' />
            <input
                type='text'
                placeholder='Type to search...'
                value={input}
                onChange={(e) => handleChange(e.target.value)}
            />
            {input && (
                <div
                    className='clear-button'
                    onClick={() => {
                        setInput('');
                        onClear();
                    }}
                >
                    Clear
                </div>
            )}
        </div>
    );
};

export default SearchBar;
