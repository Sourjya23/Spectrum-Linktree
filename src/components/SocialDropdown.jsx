import React, { useState } from 'react';

const SocialDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/login',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/accounts/login/',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C8.396 0 7.989.016 6.756.072 5.526.13 4.719.333 4.016.63c-.764.297-1.433.695-2.086 1.348C1.277 2.631.875 3.3.578 4.064.281 4.767.078 5.574.02 6.804.006 8.037 0 8.444 0 12.017c0 3.573.006 3.98.02 5.213.058 1.23.26 2.037.558 2.74.297.764.695 1.433 1.348 2.086.653.653 1.322 1.051 2.086 1.348.703.297 1.51.5 2.74.558C7.989 23.994 8.396 24 12.017 24c3.624 0 4.031-.006 5.264-.062 1.23-.058 2.037-.26 2.74-.558.764-.297 1.433-.695 2.086-1.348.653-.653 1.051-1.322 1.348-2.086.297-.703.5-1.51.558-2.74.056-1.233.062-1.64.062-5.264 0-3.624-.006-4.031-.062-5.264-.058-1.23-.26-2.037-.558-2.74-.297-.764-.695-1.433-1.348-2.086C18.634.931 17.965.533 17.201.236 16.498-.061 15.691-.264 14.461-.322 13.228-.338 12.821-.344 12.017-.344L12.017 0zm0 5.838A6.18 6.18 0 1 0 18.198 12.017 6.181 6.181 0 0 0 12.017 5.838zm0 10.188a4.007 4.007 0 1 1 0-8.014 4.007 4.007 0 0 1 0 8.014zm7.845-10.405a1.441 1.441 0 1 1-2.883 0 1.441 1.441 0 0 1 2.883 0z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/i/flow/login',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/login',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    }
  ];

  const handleSocialClick = (url) => {
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-between overflow-hidden rounded-2xl border-4 border-black px-6 py-4 font-semibold shadow-[4px_6px_0px_black] transition-all duration-200 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_3px_0px_black] active:saturate-75 w-80 bg-yellow-400"
      >
        {/* White sliding background */}
        <span className="absolute inset-0 -z-10 translate-x-[-100%] transition-transform duration-300 group-hover:translate-x-0" style={{ backgroundColor: '#f7f7f7ff' }}></span>

        {/* Text animation */}
        <div className="relative flex flex-1 items-center overflow-hidden text-lg font-bold text-left text-black pr-4 group-hover:text-black">
          <span className="transition-transform duration-300 leading-tight">
            SPECTRUM_358 | Social Media Login
          </span>
        </div>

        {/* Arrow container */}
        <div className="relative z-10 rounded-full border-4 border-black p-3 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-2 flex-shrink-0" style={{ backgroundColor: '#E4B600' }}>
          <span className="absolute inset-0 -z-10 translate-x-[-100%] rounded-full bg-yellow-400 transition-transform duration-300 group-hover:translate-x-0"></span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`relative transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
          >
            <path d="M8 10L12 14L16 10" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white border-4 border-black shadow-lg z-50">
          {socialLinks.map((social, index) => (
            <button
              key={index}
              onClick={() => handleSocialClick(social.url)}
              className="w-full flex items-center px-6 py-4 bg-white hover:bg-gray-100 transition-colors duration-200 border-b-2 border-black last:border-b-0"
            >
              <div className="mr-4">
                {social.name === 'Facebook' && (
                  <div className="w-6 h-6 bg-blue-600 flex items-center justify-center text-white font-bold text-sm">f</div>
                )}
                {social.name === 'Instagram' && (
                  <div className="w-6 h-6 flex items-center justify-center">
                    <img 
                      src="https://imgs.search.brave.com/VIuoLU8xLM-3r1H1mnyDP6mzc5DA1LNQe3ZtYev0Gf8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/ZnJlZWJpZXN1cHBs/eS5jb20vaW1hZ2Vz/L2xhcmdlLzJ4L2lu/c3RhZ3JhbS1sb2dv/LWdyYWRpZW50LXRy/YW5zcGFyZW50LnBu/Zw"
                      alt="Instagram"
                      className="w-6 h-6"
                    />
                  </div>
                )}
                {social.name === 'Twitter' && (
                  <div className="w-6 h-6 bg-blue-400 flex items-center justify-center text-white font-bold text-sm">𝕏</div>
                )}
                {social.name === 'LinkedIn' && (
                  <div className="w-6 h-6 bg-blue-700 flex items-center justify-center text-white font-bold text-sm">in</div>
                )}
              </div>
              <span className="text-black font-semibold">{social.name} Login</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SocialDropdown;
