'use client';

import { useState, useEffect } from 'react';
import { AiOutlineUser } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { influencers, marketers } from '@/lib/data';

const features = {
  'influencer-discovery': {
    title: 'Influencer Discovery',
    description: 'Find the right influencers for your campaigns',
  },
  'influencer-profiles': {
    title: 'Influencer Profiles',
    description: 'Detailed profiles of influencers',
  },
  'campaign-management': {
    title: 'Campaign Management',
    description: 'Manage your influencer campaigns',
  },
};

const InfluencerDiscovery = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredInfluencers, setFilteredInfluencers] = useState(influencers);

  useEffect(() => {
    const filteredInfluencers = influencers.filter((influencer) =>
      influencer.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInfluencers(filteredInfluencers);
  }, [searchTerm]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Influencer Discovery</h1>
      <input
        type="search"
        placeholder="Search for influencers"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-2 pl-10 text-sm text-gray-700 rounded-lg border border-gray-300 focus:ring-gray-500 focus:border-gray-500"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {filteredInfluencers.map((influencer) => (
          <div
            key={influencer.id}
            className="bg-white p-4 rounded-lg shadow-md flex flex-col"
          >
            <h2 className="text-lg font-bold mb-2">{influencer.name}</h2>
            <p className="text-sm text-gray-600">{influencer.description}</p>
            <button className="mt-4 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const InfluencerProfiles = () => {
  const [selectedInfluencer, setSelectedInfluencer] = useState(null);

  const handleInfluencerClick = (influencer) => {
    setSelectedInfluencer(influencer);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Influencer Profiles</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {influencers.map((influencer) => (
          <div
            key={influencer.id}
            className="bg-white p-4 rounded-lg shadow-md flex flex-col cursor-pointer"
            onClick={() => handleInfluencerClick(influencer)}
          >
            <h2 className="text-lg font-bold mb-2">{influencer.name}</h2>
            <p className="text-sm text-gray-600">{influencer.description}</p>
          </div>
        ))}
      </div>
      {selectedInfluencer && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-md">
            <h2 className="text-lg font-bold mb-2">{selectedInfluencer.name}</h2>
            <p className="text-sm text-gray-600">{selectedInfluencer.description}</p>
            <button
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg"
              onClick={() => setSelectedInfluencer(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CampaignManagement = () => {
  const [campaigns, setCampaigns] = useState([
    { id: 1, name: 'Campaign 1' },
    { id: 2, name: 'Campaign 2' },
  ]);

  const handleAddCampaign = () => {
    setCampaigns([...campaigns, { id: campaigns.length + 1, name: 'New Campaign' }]);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Campaign Management</h1>
      <button
        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg"
        onClick={handleAddCampaign}
      >
        Add Campaign
      </button>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {campaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-white p-4 rounded-lg shadow-md flex flex-col"
          >
            <h2 className="text-lg font-bold mb-2">{campaign.name}</h2>
            <p className="text-sm text-gray-600">Campaign details</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeaturePage = () => {
  const [featureSlug, setFeatureSlug] = useState(null);

  useEffect(() => {
    const slug = window.location.pathname.split('/').pop();
    setFeatureSlug(slug);
  }, []);

  if (!featureSlug) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Features</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.keys(features).map((slug) => (
            <div
              key={slug}
              className="bg-white p-4 rounded-lg shadow-md flex flex-col"
            >
              <h2 className="text-lg font-bold mb-2">{features[slug].title}</h2>
              <p className="text-sm text-gray-600">{features[slug].description}</p>
              <button
                className="mt-4 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg"
                onClick={() => window.location.href = `/dashboard/${slug}`}
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  switch (featureSlug) {
    case 'influencer-discovery':
      return <InfluencerDiscovery />;
    case 'influencer-profiles':
      return <InfluencerProfiles />;
    case 'campaign-management':
      return <CampaignManagement />;
    default:
      return <div>Feature not found</div>;
  }
};

export default FeaturePage;