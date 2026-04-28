'use client';

import { useState } from 'react';
import { Input, Button } from '@/components/ui';
import { clsx } from 'clsx';
import { lucideReact } from 'lucide-react';
import data from '@/lib/data';

interface CreateInfluencerFormProps {
  onSubmit: (values: any) => void;
}

const CreateInfluencerForm = ({ onSubmit }: CreateInfluencerFormProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [socialMedia, setSocialMedia] = useState('');
  const [created, setCreated] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = { name, email, phoneNumber, socialMedia };
    onSubmit(values);
    setCreated(true);
    setTimeout(() => setCreated(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className={clsx('space-y-4', 'max-w-md', 'mx-auto', 'p-4', 'bg-white', 'rounded', 'shadow')}>
      <Input
        type="text"
        label="Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter name"
        required
      />
      <Input
        type="email"
        label="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter email"
        required
      />
      <Input
        type="text"
        label="Phone Number"
        value={phoneNumber}
        onChange={(event) => setPhoneNumber(event.target.value)}
        placeholder="Enter phone number"
        required
      />
      <Input
        type="text"
        label="Social Media"
        value={socialMedia}
        onChange={(event) => setSocialMedia(event.target.value)}
        placeholder="Enter social media"
        required
      />
      <Button type="submit" className={clsx('bg-purple-500', 'text-white', 'px-4', 'py-2', 'rounded')}>
        Create Influencer
      </Button>
      {created && (
        <div className={clsx('bg-green-100', 'border', 'border-green-500', 'text-green-500', 'px-4', 'py-2', 'rounded', 'text-center')}>
          Influencer created successfully!
        </div>
      )}
    </form>
  );
};

interface FilterBarProps {
  onSearch: (search: string) => void;
  onStatus: (status: string) => void;
  onDateRange: (dateRange: string) => void;
}

const FilterBar = ({ onSearch, onStatus, onDateRange }: FilterBarProps) => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [dateRange, setDateRange] = useState('');

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    onSearch(event.target.value);
  };

  const handleStatus = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value);
    onStatus(event.target.value);
  };

  const handleDateRange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange(event.target.value);
    onDateRange(event.target.value);
  };

  return (
    <div className={clsx('space-y-4', 'max-w-md', 'mx-auto', 'p-4', 'bg-white', 'rounded', 'shadow')}>
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search"
        className={clsx('w-full', 'p-2', 'border', 'border-gray-200', 'rounded')}
      />
      <select
        value={status}
        onChange={handleStatus}
        className={clsx('w-full', 'p-2', 'border', 'border-gray-200', 'rounded')}
      >
        <option value="">Select Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      <input
        type="text"
        value={dateRange}
        onChange={handleDateRange}
        placeholder="Date Range"
        className={clsx('w-full', 'p-2', 'border', 'border-gray-200', 'rounded')}
      />
    </div>
  );
};

interface ExportButtonProps {
  onClick: () => void;
}

const ExportButton = ({ onClick }: ExportButtonProps) => {
  const handleExport = () => {
    const csvData = data.influencers.map((influencer) => {
      return {
        name: influencer.name,
        email: influencer.email,
        phoneNumber: influencer.phoneNumber,
        socialMedia: influencer.socialMedia,
      };
    });
    const csv = csvData.map((row) => Object.values(row).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'influencers.csv';
    link.click();
  };

  return (
    <button
      className={clsx('bg-purple-500', 'text-white', 'px-4', 'py-2', 'rounded')}
      onClick={handleExport}
    >
      Export to CSV
    </button>
  );
};

export { CreateInfluencerForm, FilterBar, ExportButton };