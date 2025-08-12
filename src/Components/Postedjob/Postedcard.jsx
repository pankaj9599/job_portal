import React from 'react';

const Postedcard = (props) => {
  return (
    <div className="bg-mine-shaft-900 rounded-xl p-2 border-l-4 border-l-bright-sun-400 text-mine-shaft-100 space-y-1">
      <div className="text-lg truncate font-semibold">{props.jobTitle}</div>
      <div className="text-sm text-mine-shaft-300">{props.location}</div>
      <div className="text-xs text-mine-shaft-500">{props.posted}</div>
    </div>
  );
};

export default Postedcard;
