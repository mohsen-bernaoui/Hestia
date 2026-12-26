import React, { useEffect, useState } from 'react';
import { Internship, internshipService, Job } from './API/Services';
import DefaultLayout from '../../layout/DefaultLayout';
import JobOfferCard from '../../components/Cards/JobOfferCard';
import BrowsingHeader from './BrowsingHeader';
import InternshipOfferCard from '../../components/Cards/InternshipOfferCard';
import { jobService } from './API/Services';
import FiltersSidebar from '../../components/Sidebar/BrowsingSideBar';

const OfferBrowsePage = () => {
  const [isJobs, setIsJobs] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [offers, setOffers] = useState<(Job | Internship)[]>([]);
  const [appliedFilters, setAppliedFilters] = useState({
    locations: [],
    experience: '',
    industry: '',
    interType: '',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const fetchOffers = async () => {
    try {
      if (isJobs) {
        const fetchedJobs = await jobService.getAllJobs(
            appliedFilters.locations.join(','),
            appliedFilters.experience,
            appliedFilters.industry
        );
        setOffers(fetchedJobs);
      } else {
        const fetchedInternships = await internshipService.getAllInternships(
            appliedFilters.interType,
            appliedFilters.locations.join(','),
            appliedFilters.industry
        );
        console.log("internships", fetchedInternships);
        setOffers(fetchedInternships);
      }
    } catch (error) {
      console.error('Error fetching offers:', error);
    }
  };
  const handleSearch = async (query: string) => {
    try {
      const filteredOffers = isJobs ? await jobService.searchJobs(query) : await internshipService.searchInternships(query);
      setOffers(filteredOffers);
    } catch (error) {
      console.error('Error searching offers:', error);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, [appliedFilters, isJobs]);

  useEffect(() => {
    if (searchQuery.trim() !== '') {
      handleSearch(searchQuery);
    } else {
      fetchOffers();
    }
  }, [searchQuery, isJobs]);

  const handleFilterChange = (filters: any) => {
    setAppliedFilters(filters);
  };
  const handleTabChange = () => {
    setIsJobs(!isJobs);
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };
  return (
      <DefaultLayout>
        <div className="lg:flex">
          {/* Sidebar Button */}
          <button
              onClick={toggleSidebar}
              className="lg:hidden fixed top-30 right-4 p-3 bg-red-700 text-white rounded-full z-50"
          >
            {sidebarVisible ? (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                  <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
            ) : (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                  <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
            )}
          </button>


          {/* Sidebar */}
          <div
              className={`fixed lg:relative lg:flex-shrink-0 ${
                  sidebarVisible ? 'block' : 'hidden'
              } lg:block lg:top-0 lg:left-0 p-4 z-40`}
          >
            <FiltersSidebar onFilterChange={handleFilterChange} isJobs={isJobs} />
          </div>


          {/* Content */}
          <div className="lg:ml-3 lg:mr-6">
            <BrowsingHeader
                activeTab={isJobs}
                onTabChange={handleTabChange}
                onSearch={handleSearch}
                searchQuery={searchQuery}
                onInputChange={handleInputChange}
            />
            <div className="max-w-7xl mx-auto px-4 mt-10">
              <div className="grid gap-10 grid-cols-1 sm:grid-cols-2">
                {offers.map((offer, index) => (
                    isJobs ? (
                        <JobOfferCard key={index} job={offer as Job} />
                    ) : (
                        <InternshipOfferCard key={index} internship={offer as Internship} />
                    )
                ))}
              </div>
            </div>
          </div>
        </div>
      </DefaultLayout>
  );
};

export default OfferBrowsePage;
