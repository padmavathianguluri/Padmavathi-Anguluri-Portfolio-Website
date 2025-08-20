import { Project, Experience, Skill } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Client Relationship Management(CRM) - Dashboard',
    description: 'A collaborative project management tool with real-time updates, team collaboration features, and advanced analytics dashboard.',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
    technologies: ['React.js', 'Redux', 'Vite', 'Tailwind CSS','Recharts'],
    liveUrl: 'https://crm-dashboard-navy-eight.vercel.app/',
    githubUrl: 'https://github.com/padmavathianguluri/CRM_Dashboard',
    featured: true
  },
   {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Built with modern technologies for optimal performance.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TypeScript'],
    liveUrl: "https://ecommerce-website-beta-liart.vercel.app",
    githubUrl: "https://github.com/padmavathianguluri/Ecommerce_Website",
    featured: true
  },
  {
    id: '3',
    title: 'WhatsApp Web Clone – Real-Time Chat Application',
    description: 'Developed a WhatsApp Web Clone, a full-stack real-time chat application that processes webhook payloads, stores conversations in MongoDB Atlas, and presents them in a responsive WhatsApp-style interface. The app supports message grouping by users, status updates (sent, delivered, read), and a send-message simulation, with optional real-time updates via WebSockets. Built with React.js, Node.js, Express.js, and MongoDB, and deployed on Vercel and Render for public access.',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/b44e07172234665.Y3JvcCwxMzA5LDEwMjQsMTIsMA.png',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'Vercel', 'Render'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: false
  }
];

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Java Full Stack Developer',
    company: 'KodNest Technologies',
    location: 'Bengaluru',
    startDate: 'Jul 2024',
    endDate: 'Mar 2025',
    description: [
      'Completed a six-month intensive training in Java & Python Full Stack Development.',
      'Gained hands-on experience in Competitive Programming, Web Development, SQL, and Testing.',
      'Developed end-to-end applications using Java, Spring Boot, React.js, Node.js, and MySQL.',
      'Trained in problem-solving, debugging, and scalable application development.',
      'Equipped with skills for a versatile tech career across backend, frontend, and database management.'
    ],
    technologies: ['Java', 'React', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'MySQl', 'MongoDB']
  },
  {
    id: '2',
    title: 'Website Design and Development Intern',
    company: 'iStudio',
    location: 'Remote',
    startDate: 'May 2025',
    endDate: 'Aug 2025',
    description: [
    'Completed a structured internship in website design and development.',
'Gained hands-on experience with responsive web design, UI/UX implementation, and modern frontend development practices.',
'Worked on real-world projects improving skills in HTML, CSS, JavaScript, and React.js.',
'Successfully completed both training and internship program.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Git/GitHub', 'Vercel']
  },
  {
    id: '3',
    title: 'Web Development Intern (WordPress)',
    company: 'SmartInternz',
    location: 'Tirupati',
    startDate: 'Feb 2024',
    endDate: 'Aug 2024',
    description: [
'Completed a 6-month long-term internship cum project (240 hours) focused on WordPress website development.',
'Gained hands-on experience in creating, customizing, and deploying dynamic websites using WordPress.',
'Internship conducted by SmartBridge Educational Services Pvt. Ltd. in collaboration with APSCHE.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress','MySQL', 'PHP (basics)']
  }
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
{ name: 'JavaScript (ES6+)', level: 85, category: 'frontend' },
{ name: 'HTML5', level: 90, category: 'frontend' },
{ name: 'CSS3', level: 85, category: 'frontend' },
{ name: 'Tailwind CSS', level: 80, category: 'frontend' },
  { name: 'WordPress', level: 70, category: 'frontend' },

  // Backend
  { name: 'Java (Core & Advanced)', level: 90, category: 'backend' },
{ name: 'Spring Boot', level: 85, category: 'backend' },
{ name: 'Hibernate', level: 80, category: 'backend' },
{ name: 'Python (Intermediate)', level: 65, category: 'backend' },

  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'MySql', level: 75, category: 'backend' },
  { name: 'MongoDB', level: 70, category: 'backend' },
  { name: 'Data Structures & Algorithms', level: 80, category: 'backend' },

  // Tools
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'Eclipse', level: 80, category: 'tools' },
{ name: 'VS Code', level: 85, category: 'tools' },

  
  // Soft Skills
  { name: 'Communication', level: 95, category: 'soft' },
  { name: 'Problem Solving', level: 90, category: 'soft' },
  { name: 'Team Leadership', level: 85, category: 'soft' },
  { name: 'Project Management', level: 80, category: 'soft' }
];