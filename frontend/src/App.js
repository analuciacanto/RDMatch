import Wizard from './components/Wizard/Wizard';
import logo from './assets/images/RDMatch.svg?url';
import React from 'react';

function App() {
  return (
    <div className="bg-brandBlue min-h-screen relative px-4 py-4 sm:px-4 md:px-6 lg:px-8 xl:px-18 2xl:px-48 flex items-center justify-center">
      
      {/* Logo no canto superior direito */}
      <img 
        src={logo} 
        alt="logo" 
        className="w-56 absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8"
      />

      <Wizard />
    </div>
  );
}

export default App;
