import React from 'react';
import FancyButton from '../components/FancyButton';
import SocialDropdown from '../components/SocialDropdown';

const Landing = () => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center px-6 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #E4B600 0%, #E09504 100%)' }}>
      <div className="text-center mb-12">
        <div className="flex flex-col items-center justify-center mb-3">
          <img 
            src="https://vocal-nougat-e6e714.netlify.app/assets/Spectrum3581-DZhShHny.png" 
            alt="Spectrum Logo" 
            className="w-20 h-20 mb-4"
          />
          <h1 className="text-4xl font-black text-black">SPECTRUM | 358</h1>
        </div>
        <p className="text-gray-700 text-lg max-w-lg font-semibold">Ideas to Impact, Beyond the Spectrum.</p>
      </div>

      <div className="w-full flex flex-row flex-wrap gap-4 justify-center items-center">
        <FancyButton 
          text="SPECTRUM_358 | Admin Dashboard"
          route="https://vocal-nougat-e6e714.netlify.app/"
          isExternal={true}
        />
        
        <FancyButton 
          text="SPECTRUM_358 | Hosting Server"
          route="https://spectrum358.com"
          isExternal={true}
        />
        
        <FancyButton 
          text="SPECTRUM_358 | Landing Page"
          route="https://spectrum358.com"
          isExternal={true}
        />
        
        <SocialDropdown />
        
        <FancyButton 
          text="SPECTRUM_358 | Google Play Store"
          route="https://play.google.com/store/apps/details?id=com.kyptronixllp.spectrum"
          isExternal={true}
        />
        <FancyButton 
          text="SPECTRUM_358 | App store download " 
          route="https://www.apple.com/in/?cid-oas-in-domains-apple.in/" 
          isExternal={true}
        />
      </div>
    </div>
  );
};

export default Landing;
