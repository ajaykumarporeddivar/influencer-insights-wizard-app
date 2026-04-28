import { DEMO_USER } from '../lib/data';

function App() {
  return (
    <div>
      <h1>Influencer Insights Wizard</h1>
      <p>Demo Mode</p>
      <p>Logged in as: {DEMO_USER.email}</p>
    </div>
  );
}

export default App;