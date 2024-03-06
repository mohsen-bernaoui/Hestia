
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getUserProfile } from '../../pages/api';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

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
    <div className="relative flex items-center space-x-4">
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="px-4 py-2 rounded-full border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent w-full md:w-64 shadow-sm hover:shadow-md transition-all duration-200"
      />
      <button
        onClick={handleSearch}
        className="rounded-full px-6 py-2 bg-red-500 text-white font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 hover:bg-red-600"
      >
        Search
      </button>
    </div>


  );
};

export default SearchBar;