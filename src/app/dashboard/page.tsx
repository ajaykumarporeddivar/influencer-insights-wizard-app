'use client';

import { STATS, MOCK_INFLUENCERS, RECENT_ACTIVITY, DEMO_USER } from '@/lib/data';
import { StatCard, Card, CardHeader, CardTitle, CardContent, Badge, Avatar } from '@/components/ui';
import { clsx } from 'clsx';

const date = new Date();

function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Good morning, {DEMO_USER.name} ({date.toLocaleDateString()})</h1>
      <div className="flex justify-between mb-8">
        {STATS.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Card className="col-span-2 md:col-span-3">
          <CardHeader>
            <CardTitle>Influencer List</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left">Name</th>
                  <th className="text-left">Email</th>
                  <th className="text-left">Phone Number</th>
                  <th className="text-left">Social Media</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_INFLUENCERS.slice(0, 8).map((influencer) => (
                  <tr key={influencer.id} className={clsx(influencer.id % 2 === 0 && 'bg-gray-100')}>
                    <td>{influencer.name}</td>
                    <td>{influencer.email}</td>
                    <td>{influencer.phone_number}</td>
                    <td>{influencer.social_media}</td>
                    <td>
                      <Badge variant="green" size="sm">
                        Active
                      </Badge>
                    </td>
                    <td>
                      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        View
                      </button>
                      <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {RECENT_ACTIVITY.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-center mb-2">
                <Avatar src={activity.avatar} size="sm" />
                <span className="ml-2">{activity.text}</span>
                <span className="ml-2 text-gray-500 text-xs">{activity.time_ago}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="flex justify-between mt-8">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          New Contract
        </button>
        <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
          Send Invoice
        </button>
        <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
          View Reports
        </button>
      </div>
    </div>
  );
}

export default DashboardPage;