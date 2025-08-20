import React from 'react';
import { skills } from '../data/portfolio';

const Skills: React.FC = () => {
  const categories = {
    frontend: 'Frontend',
    backend: 'Backend',
    tools: 'Tools & Platforms',
    soft: 'Soft Skills'
  };

  const categoryColors = {
    frontend: 'bg-blue-500',
    backend: 'bg-green-500',
    tools: 'bg-purple-500',
    soft: 'bg-amber-500'
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(categories).map(([key, title]) => (
            <div key={key} className="bg-slate-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-slate-800 mb-6 text-center">
                {title}
              </h3>
              <div className="space-y-4">
                {skills
                  .filter(skill => skill.category === key)
                  .map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-700 font-medium">{skill.name}</span>
                        <span className="text-slate-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-1000 ${categoryColors[skill.category as keyof typeof categoryColors]}`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional certifications or achievements */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-slate-800 text-center mb-8">
            Certifications & Achievements
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-6 rounded-lg text-center border border-teal-100">
              <div className="text-teal-600 font-semibold mb-2">Bolt IoT</div>
              <div className="text-slate-700">Python Programming Internship</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg text-center border border-purple-100">
              <div className="text-purple-600 font-semibold mb-2">KodNest Technologies</div>
              <div className="text-slate-700">Java Full Stack Developer</div>
            </div>
             {/* iStudio */}
    <a 
      href="/certificates/istudio.pdf" 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg text-center border border-amber-100 hover:shadow-lg transition"
    >
      <div className="text-amber-600 font-semibold mb-2">iStudio</div>
      <div className="text-slate-700">Website Design & Development Internship</div>
    </a>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg text-center border border-amber-100">
              <div className="text-amber-600 font-semibold mb-2">SmartInternz</div>
              <div className="text-slate-700">Web Development with WordPress Intern</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;