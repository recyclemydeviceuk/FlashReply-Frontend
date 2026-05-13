import Header from './components/Header';
import HomeHero from './components/HomeHero';
import HomeProblems from './components/HomeProblems';
import HomeFeatures from './components/HomeFeatures';
import HomeIntegrations from './components/HomeIntegrations';
import HomeCertifications from './components/HomeCertifications';
import HomeShowcase from './components/HomeShowcase';
import HomeHowToGetIn from './components/HomeHowToGetIn';
import HomeDiscoveryCall from './components/HomeDiscoveryCall';
import HomeFooter from './components/HomeFooter';

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header fullWidth />
      <HomeHero />
      <HomeProblems />
      <HomeFeatures />
      <HomeIntegrations />
      <HomeCertifications />
      <HomeShowcase />
      <HomeHowToGetIn />
      <HomeDiscoveryCall />
      <HomeFooter />
    </div>
  );
}

export default Home;
