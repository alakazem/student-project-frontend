import React from 'react';

const WarningBanner = () => {
  return (
    <div className="relative z-10 w-full bg-yellow-200/90 border-b-2 border-yellow-500 text-center py-2 px-4 text-base font-semibold text-gray-900 shadow-lg">
      <span>⚠️ Demo project only. Do not enter real personal information or real account credentials.</span>
    </div>
  );
};

export default WarningBanner;
