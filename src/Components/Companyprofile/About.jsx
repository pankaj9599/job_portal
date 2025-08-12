import React from 'react';
import { companyData } from '../../Data/Data';
 
function About() {
  const data = companyData;

  return (
    <div className="p-6 bg-mine-shaft-900 rounded-2xl shadow-lg space-y-6">
      {Object.keys(data).map((key, index) => {
        if (key === 'name') return null;

        return (
          <div key={index} className="border-b border-mine-shaft-700 pb-4">
            <div className="text-lg font-semibold text-bright-sun-400 capitalize mb-1">
              {key.replace(/([A-Z])/g, ' $1')}
            </div>
            <div className="text-mine-shaft-300 text-base leading-relaxed">
              {key === 'website' ? (
                <a
                  href={data[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bright-sun-200 hover:underline"
                >
                  {data[key]}
                </a>
              ) : Array.isArray(data[key]) ? (
                data[key].join(', ')
              ) : (
                data[key]
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default About;
