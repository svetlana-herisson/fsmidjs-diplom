import { BookOpen, ContactRound, UserRound } from 'lucide-react';
import React, { useState } from 'react';

const UserFilter = ({ onFilterChange }) => {
  const [activeFilter, setActiveFilter] = useState('Все');


  const filters = ['Все', 'Администратор', 'Библиотекарь', 'Клиент'];

  
  const filterIcons = {
    'Администратор': <ContactRound key="admin" />,
    'Библиотекарь': <BookOpen key="librarian" />,
    'Клиент': <UserRound key="client" />,
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    onFilterChange(filter); 
  };


  return (
    <div className="user-filter">
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => handleFilterClick(filter)}
          >
            {filterIcons[filter]}
            <span className="filter-text">{filter}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserFilter;
