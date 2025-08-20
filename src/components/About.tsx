import React from 'react';
import { Code, Users, Award, Coffee } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <Code size={24} />, value: '4', label: 'Projects Completed' },
    { icon: <Users size={24} />, value: 'Fresher', label: '<1 Year Experience' }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            About Me
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Passionate developer with a love for creating innovative solutions
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="prose prose-lg text-slate-700 space-y-6">
              <p>
                Hello! I'm Padmavathi Anguluri, a passionate full-stack developer . 
                My journey into web development started during my computer science studies, and I've 
                been hooked ever since.
              </p>
              
              <p>
                I specialize in building exceptional digital experiences using modern technologies 
                like React, Node.js, and TypeScript. My approach combines technical expertise with 
                creative problem-solving to deliver solutions that not only work flawlessly but 
                also delight users.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or enjoying a good cup of coffee while brainstorming the 
                next big idea. I believe in continuous learning and staying at the forefront of 
                web development trends.
              </p>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-teal-600 mt-8">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">My Mission</h3>
                <p className="text-slate-600">
                  To create meaningful digital experiences that solve real-world problems 
                  and make technology more accessible to everyone.
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <div className="relative">
    
              <div className="absolute -bottom-6 -right-6 bg-teal-600 text-white p-6 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">Fresher</div>
                <div className="text-sm"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats */}
       <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="text-teal-600 mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-2">{stat.value}</div>
              <div className="text-slate-600 text-sm">{stat.label}</div>
            </div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default About;