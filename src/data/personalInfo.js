import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaInstagram,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import profile from '../assets/download.jpg';
export const personalInfo = {
  name: 'Dhanasoorya',
  firstName: 'Dhana',
  role: 'Aspiring Software Engineer',
  location: 'Tamil Nadu, India',
  email: 'medhanasoorya2007@gmail.com',
  phone: '+91 8925485954',
  greeting: "Hi, I'm",
  heroIntro:
    'Aspiring Software Engineer passionate about building scalable web applications, exploring Artificial Intelligence, and continuously learning modern technologies. I enjoy transforming ideas into impactful digital products through clean code and thoughtful design.',
  about: {
    intro:
      "I'm Dhanasoorya M.E., a B.E. Computer Science (Artificial Intelligence & Machine Learning) student at PSG College of Technology. I'm passionate about software development and enjoy building full-stack applications using the MERN stack while continuously expanding my knowledge in AI/ML, cloud computing, system design, and modern software engineering. I believe in learning by building projects, solving problems, and exploring technologies that create meaningful real-world impact.",
    objective:
      "I'm actively seeking internship opportunities where I can contribute, learn from experienced engineers, and grow as a software developer. My goal is to build impactful products, strengthen my technical foundation, and continuously explore emerging technologies across software engineering, AI, and cloud computing.",
    education: {
      degree:
        'B.E. Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
      school: 'PSG College of Technology, Coimbatore',
      period: '2025 – 2029',
      detail:
        'Focused on software engineering, full-stack development, AI/ML, data structures, algorithms, and modern computing technologies.',
    },
  },
  stats: [
    { id: 'projects', label: 'Projects', value: 2, suffix: '' },
    { id: 'dsa', label: 'DSA Problems', value: 100, suffix: '+' },
    { id: 'tech', label: 'Technologies', value: 18, suffix: '+' },
    {
      id: 'learning',
      label: 'Currently Learning',
      value: 1,
      suffix: '',
      isStatic: true,
    },
  ],

  learningNow:
    'Artificial Intelligence, System Design, Cloud Computing & DevOps',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/alexrivera',
      icon: FaGithub,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/alexrivera',
      icon: FaLinkedinIn,
    },
    // { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/alexrivera', icon: SiLeetcode },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com/yourusername',
      icon: FaInstagram,
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:[EMAIL_ADDRESS]',
      icon: FaEnvelope,
    },
  ],
};

export const profileImage = profile;
