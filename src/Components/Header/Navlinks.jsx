import React from 'react';
import { Link } from 'react-router-dom';

function Navlinks() {
  return (
    <div className="flex gap-5 text-sm font-semibold">
      <Link to="/findjob" className="text-white hover:text-bright-sun-400 hover:underline hover:scale-105 transition duration-300" >Find Job</Link>
      <Link to="/findtalent" className="text-white hover:text-bright-sun-400 hover:underline hover:scale-105 transition duration-300">Find Talent</Link>
      <Link to="/postjob"className="text-white hover:text-bright-sun-400 hover:underline hover:scale-105 transition duration-300" > Post Jobs</Link>
      <Link to="/postedjob"className="text-white hover:text-bright-sun-400 hover:underline hover:scale-105 transition duration-300">Posted Jobs </Link>
      <Link to="/history"className="text-white hover:text-bright-sun-400 hover:underline hover:scale-105 transition duration-300">History </Link>
      <Link to="/signup"className="text-white hover:text-bright-sun-400 hover:underline hover:scale-105 transition duration-300">signup </Link>
    </div>
  );
}

export default Navlinks;
