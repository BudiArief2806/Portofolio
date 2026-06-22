import { Injectable } from '@nestjs/common';
import { Portfolio } from './portfolio.types';

@Injectable()
export class PortfolioService {
  getPortfolio(): Portfolio {
    return {
      profile: {
        name: 'Arief Budianto',
        initials: 'AB',
        role: 'Shift Manager & Informatics Engineering Student',
        location: 'Bekasi',
        email: 'arifbudi2806@gmail.com',
        phone: '087777282806',
        linkedin: 'https://www.linkedin.com/in/arief-budianto/',
        github: 'https://github.com/BudiArief2806',
        summary:
          'I am Arief Budianto, with 2 years and 6 months of experience as a Shift Manager at SPBU Shell Deltamas. I managed daily operations, team schedules, and HSSE implementation to ensure work followed company SOP. I also created an internal rule to improve employee discipline and reduce unsafe habits in the work area. I have skills in operations, team leadership, communication, basic web development, and AI Agent usage. I am adaptable, willing to learn new things, and ready to grow in a professional work environment.',
      },
      stats: [
        { value: '2Y 6M', label: 'Shift Manager Experience' },
        { value: '3', label: 'Working Experiences' },
        { value: '3', label: 'Certifications & Award' },
      ],
      education: [
        {
          institution: 'SMKN 1 Tarumajaya',
          period: 'Jun 2020',
          program: 'Teknik Kendaraan Ringan Otomotif',
          tone: 'cyan',
        },
        {
          institution: 'Universitas Bani Saleh',
          period: 'Sep 2020 - Present',
          program: 'S1, Teknik Informatika',
          description: 'I am currently studying Informatics Engineering and preparing my thesis for the final exam in August.',
          tone: 'violet',
        },
        {
          institution: 'RevoU',
          period: 'Oct 2025 - Mei 2026',
          program: 'Bootcamp Fullstack Software Engineering',
          description: 'Fullstack software engineering bootcamp focused on modern web development and professional software engineering practice.',
          tone: 'purple',
        },
      ],
      revoProjects: [
        {
          title: 'RevoFun',
          subtitle: '',
          group: 'RevoU',
          category: 'Web Application',
          period: 'Dec 2025 - Jan 2026',
          tone: 'violet',
          highlights: [
            'Developed three interactive browser-based mini-games with responsive UI and dynamic score tracking.',
            'Engineered responsive cross-device UI components using Tailwind CSS and Vanilla TypeScript for robust DOM manipulation.',
            'Implemented client-side data persistence using LocalStorage API to track user scores and maintain dynamic leaderboards.',
          ],
          metrics: [
            { value: '3', label: 'Mini-games' },
            { value: 'Client-side', label: 'Data Persistence' },
            { value: 'Responsive', label: 'Web UI' },
          ],
          stack: ['HTML5', 'CSS', 'Tailwind CSS', 'JavaScript', 'TypeScript'],
        },
        {
          title: 'RevoShop',
          subtitle: '',
          group: 'RevoU',
          category: 'Web Application',
          period: 'Jan 2026 - Feb 2026',
          tone: 'cyan',
          highlights: [
            'Built a comprehensive e-commerce storefront leveraging Next.js App Router with optimized SSR and ISR.',
            'Developed administrative dashboards integrating remote Platzi API for product inventory and category CRUD operations.',
            'Established reliable client-side cart management and test coverage using Jest and React Testing Library.',
          ],
          metrics: [
            { value: 'SSR/ISR', label: 'Optimization' },
            { value: 'CRUD', label: 'Admin Operations' },
            { value: 'Unit', label: 'Test Coverage' },
          ],
          stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Jest', 'React Testing Library', 'Fetch API'],
          linkLabel: 'Live',
        },
        {
          title: 'RevoBank Backend API',
          subtitle: '',
          group: 'RevoU',
          category: 'Backend System',
          period: 'Mar 2026 - Apr 2026',
          tone: 'purple',
          highlights: [
            'Engineered a production-ready secure digital banking API with NestJS and dual-token JWT authentication.',
            'Designed a scalable PostgreSQL database via Prisma ORM to support atomic financial transactions across core models.',
            'Standardized predictable client consumption using global response interceptors, exception filters, and Swagger documentation.',
          ],
          metrics: [
            { value: 'RBAC', label: 'Security' },
            { value: 'Atomic', label: 'Transactions' },
            { value: 'E2E', label: 'Testing' },
          ],
          stack: ['NestJS', 'Prisma ORM', 'PostgreSQL', 'JWT', 'Swagger OpenAPI', 'Jest', 'TypeScript', 'Bcrypt'],
          linkLabel: 'Code',
        },
        {
          title: 'DIABSTROK HOSPITAL',
          subtitle: '',
          group: 'RevoU',
          category: 'Backend System',
          period: 'Jan 2026 - May 2026',
          tone: 'purple',
          highlights: [
            'Architected a backend system for hospital service workflows using NestJS and serverless Neon PostgreSQL.',
            'Automated scheduled operational tasks with cron jobs to improve backend reliability.',
            'Optimized media handling by piping Multer buffers directly to Cloudinary for secure document uploads.',
          ],
          metrics: [
            { value: 'Dual-Token', label: 'Auth Model' },
            { value: 'Automated', label: 'Alert Cron Jobs' },
            { value: 'Serverless', label: 'Database' },
          ],
          stack: ['NestJS', 'Node.js', 'Neon PostgreSQL', 'Prisma', 'Cloudinary', 'JWT', 'TypeScript', 'Multer', 'Swagger'],
          linkLabel: 'Code',
          linkHref: 'https://github.com/Revou-FSSE-Oct25/crack-be-BudiArief2806.git',
        },
        {
          title: 'DIABSTROK HOSPITAL',
          subtitle: '',
          group: 'RevoU',
          category: 'Web Application',
          period: 'Jan 2026 - May 2026',
          tone: 'cyan',
          highlights: [
            'Developed a responsive hospital service frontend using Next.js 15 App Router and Edge Middleware.',
            'Built interactive dashboards with data visualization for operational monitoring.',
            'Configured custom Axios interceptors to process multipart form-data uploads and API responses.',
          ],
          metrics: [
            { value: 'Edge', label: 'Middleware' },
            { value: 'Interactive', label: 'Admin Dashboards' },
            { value: 'Secure', label: 'KYC Uploads' },
          ],
          stack: ['Next.js', 'TypeScript', 'Axios', 'Recharts', 'Tailwind CSS', 'Role-based UI'],
          linkLabel: 'Code',
          linkHref: 'https://github.com/Revou-FSSE-Oct25/crack-fe-BudiArief2806.git',
        },
        {
          title: 'Shell Deltamas Shift Operations',
          subtitle: 'Daily operations, staff scheduling, and SOP implementation',
          group: 'Shell',
          category: 'Operations',
          period: 'May 2023 - Oct 2025',
          tone: 'cyan',
          highlights: [
            'Managed employee schedules and daily task distribution to keep operations running consistently.',
            'Delivered SOP and HSSE guidance during daily work to improve team discipline and safety awareness.',
            'Created and enforced a no-smoking rule after identifying unsafe habits in the work area.',
          ],
          metrics: [
            { value: '2Y 6M', label: 'Shift Manager' },
            { value: 'HSSE', label: 'Safety Practice' },
            { value: 'SOP', label: 'Compliance' },
          ],
          stack: ['Operations Management', 'Work Schedule Management', 'SOP Implementation', 'HSSE', 'Team Supervision'],
        },
        {
          title: 'Shell Customer Service & Mechanic Support',
          subtitle: 'Cashier service, product promotion, and vehicle maintenance support',
          group: 'Shell',
          category: 'Customer Operations',
          period: 'Apr 2022 - Apr 2023',
          tone: 'purple',
          highlights: [
            'Served customers politely and professionally during daily transactions.',
            'Recommended suitable products and promotions to support customer needs and sales targets.',
            'Performed oil changes for motorcycles and cars according to company standards.',
          ],
          metrics: [
            { value: '1Y', label: 'Service Role' },
            { value: 'Sales', label: 'Promotion' },
            { value: 'Mechanic', label: 'Oil Change' },
          ],
          stack: ['Customer Service', 'Product Promotion', 'Cashier Operations', 'Basic Mechanic', 'Communication'],
        },
        {
          title: 'Mobile Hardware Repair Learning',
          subtitle: 'Personal interest in phone hardware repair and troubleshooting',
          group: 'Personal',
          category: 'Personal Learning',
          period: 'Ongoing',
          tone: 'cyan',
          highlights: [
            'Explores mobile phone hardware repair, component behavior, and basic troubleshooting workflows.',
            'Practices careful problem identification before taking repair or maintenance steps.',
            'Builds practical technical curiosity alongside formal Informatics Engineering study.',
          ],
          metrics: [
            { value: 'Repair', label: 'Interest' },
            { value: 'Troubleshooting', label: 'Practice' },
            { value: 'Devices', label: 'Learning' },
          ],
          stack: ['Hardware Troubleshooting', 'Device Analysis', 'Problem Solving', 'Willingness to Learn'],
        },
      ],
      experience: [
        {
          role: 'Office Boy / Helper',
          company: 'PT Abdi Metal Enginering',
          period: 'Apr 2020 - May 2021',
          tone: 'cyan',
          achievements: [
            'Maintained office cleanliness and organized the work area, helping employees work in a clean and comfortable environment.',
            'Supported daily office operations by preparing rooms, organizing equipment, and helping coworkers when needed.',
          ],
        },
        {
          role: 'Kasir & Mechanic',
          company: 'SPBU SHELL Deltamas',
          period: 'Apr 2022 - Apr 2023',
          tone: 'violet',
          achievements: [
            'Served customers politely and professionally during daily transactions.',
            'Offered suitable products and promotions to help customers find the best option.',
            'Promoted and recommended featured products to increase sales.',
            'Performed oil changes for motorcycles and cars according to company standards.',
          ],
        },
        {
          role: 'Shift Manager',
          company: 'SPBU SHELL Deltamas',
          period: 'May 2023 - Oct 2025',
          tone: 'purple',
          achievements: [
            'Managed employee schedules and daily task distribution.',
            'Created and enforced a no-smoking rule in the work area after identifying unsafe habits, helping employees follow SOP and reduce safety risks.',
            'Delivered SOP and HSSE guidance to employees during daily operations, improving team discipline, safety awareness, and compliance with company procedures.',
          ],
        },
      ],
      skillGroups: [
        {
          title: 'Hard Skills',
          subtitle: 'Operations and technical skills',
          count: 6,
          tone: 'cyan',
          skills: ['Operations Management', 'Work Schedule Management', 'SOP Implementation', 'HSSE', 'Team Supervision', 'Basic Web Development'],
        },
        {
          title: 'Soft Skills',
          subtitle: 'Professional strengths',
          count: 7,
          tone: 'violet',
          skills: ['Leadership', 'Communication', 'Problem Solving', 'Adaptability', 'Teamwork', 'Discipline', 'Willingness to Learn'],
        },
        {
          title: 'Tools',
          subtitle: 'Daily productivity and development tools',
          count: 7,
          tone: 'purple',
          skills: ['Microsoft Word', 'Microsoft Excel', 'Visual Studio Code', 'GitHub', 'Postman', 'ChatGPT', 'AI Agent'],
        },
        {
          title: 'Languages',
          subtitle: 'Communication',
          count: 2,
          tone: 'cyan',
          skills: ['Bahasa Indonesia', 'English basic'],
        },
      ],
      certifications: [
        {
          title: 'Database Design - English',
          issuer: 'Oracle Academy',
          period: 'Mar 2026',
          tone: 'cyan',
        },
        {
          title: 'Java Programming - English',
          issuer: 'Oracle Academy',
          period: 'Mar 2026',
          tone: 'violet',
        },
        {
          title: 'Best Employee Award',
          issuer: 'SPBU SHELL Deltamas 2023',
          period: '2023',
          tone: 'purple',
        },
      ],
      interests: [
        'Interested in mobile phone hardware repair, basic troubleshooting, and learning how devices work.',
      ],
      contact: [
        { label: 'Email', href: 'mailto:arifbudi2806@gmail.com' },
        { label: 'Phone', href: 'tel:087777282806' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arief-budianto/' },
        { label: 'GitHub', href: 'https://github.com/BudiArief2806' },
      ],
    };
  }
}
