
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getUserProfile } from '../../pages/api';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate =  useNavigate();

  const handleSearch = async () => {
    try {
      const profile = await getUserProfile(searchQuery);
      console.log(profile.username);
      navigate(`/profiles/${searchQuery}`);
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search ..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border border-gray-300 rounded-md p-2 w-full md:w-64"
      />
      <button
        onClick={handleSearch}
        className="absolute  top-0 bottom-0 right-0 px-4 bg-primary text-white rounded-md "
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;