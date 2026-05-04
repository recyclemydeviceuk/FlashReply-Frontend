import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import FeaturesBenefits from './components/FeaturesBenefits';
import WhyFlashReply from './components/WhyFlashReply';
import AIAgentBuilder from './components/AIAgentBuilder';
import ChannelIntegrations from './components/ChannelIntegrations';
import LatestNews from './components/LatestNews';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBanner />
      <FeaturesBenefits />
      <WhyFlashReply />
      <AIAgentBuilder />
      <ChannelIntegrations />
      <LatestNews />
      <Footer />
    </div>
  );
}

export default App;
