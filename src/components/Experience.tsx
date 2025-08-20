import React from 'react';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experiences } from '../data/portfolio';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            My journey through various roles and companies
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-teal-200 transform md:-translate-x-0.5"></div>
            
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-teal-600 rounded-full transform -translate-x-2 md:-translate-x-2 border-4 border-white shadow-lg z-10"></div>
                
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-16 md:ml-0`}>
                  <div className="bg-slate-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border-l-4 border-teal-600">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <div className="flex items-center text-slate-500 text-sm">
                        <Calendar size={14} className="mr-1" />
                        {exp.startDate} - {exp.endDate}
                      </div>
                      <div className="flex items-center text-slate-500 text-sm">
                        <MapPin size={14} className="mr-1" />
                        {exp.location}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-slate-800 mb-1">
                      {exp.title}
                    </h3>
                    <div className="text-lg text-teal-600 font-medium mb-4">
                      {exp.company}
                    </div>
                    
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((desc, descIndex) => (
                        <li key={descIndex} className="flex items-start text-slate-700">
                          <ChevronRight size={16} className="text-teal-600 mt-0.5 mr-2 flex-shrink-0" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-white text-slate-700 px-3 py-1 rounded-full text-sm border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Education Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-slate-800 text-center mb-12">
            Education
          </h3>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-8 border border-teal-100">
              <div className="text-center">
                <h4 className="text-2xl font-semibold text-slate-800 mb-2">
                  Master of Computer Applications
                </h4>
                <div className="text-lg text-teal-600 mb-4">
                  Sri Padmavati Mahila Visvavidyalayam, Tirupati
                </div>
                <div className="flex justify-center items-center space-x-6 text-slate-600">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    2022-2024
                  </div>
                  <div>Tirupati</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;