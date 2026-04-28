import { MOCK_INFLUENCERS, MOCK_MARKETERS } from '../lib/data';

function Home() {
  return (
    <div>
      <h1>Influencers</h1>
      <ul>
        {MOCK_INFLUENCERS.map((influencer) => (
          <li key={influencer.id}>{influencer.name}</li>
        ))}
      </ul>
      <h1>Marketers</h1>
      <ul>
        {MOCK_MARKETERS.map((marketer) => (
          <li key={marketer.id}>{marketer.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Home;