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
          'I am Arief Budianto, with 2 years and 6 months of experience as a Shift Manager at SPBU Shell Deltamas. I managed daily operations, team schedules, and HSSE implementation to ensure work followed company SOP. I also created an internal rule to improve employee discipline and reduce unsafe habits in the work area. I am currently developing my skills in Full-Stack Software Engineering at RevoU, focusing on React, Next.js, NestJS, REST API development, PostgreSQL, Prisma ORM, API testing, GitHub, and basic deployment. I have worked on a healthcare application project that helps users access hospital, doctor, room, and booking information through a web-based system. With my operations background and software development training, I am ready to contribute as a Junior Software Engineer or Full-Stack Developer who can combine discipline, problem-solving, and continuous learning in a professional technology team.',
      },
      stats: [
        { value: '2Y 6M', label: 'Shift Manager Experience' },
        { value: '3', label: 'Working Experiences' },
        { value: '4', label: 'Certifications & Award' },
      ],
      education: [
        {
          institution: 'Universitas Bani Saleh',
          period: 'Sep 2020 - Present',
          program: 'S1, Teknik Informatika',
          description: 'I am currently studying Informatics Engineering and preparing my thesis for the final exam in August.',
          logoSrc: '/assets/img/Universitas%20Banisaleh%20.png',
          logoAlt: 'Universitas Bani Saleh logo',
          tone: 'violet',
        },
        {
          institution: 'RevoU',
          period: 'Oct 2025 - Mei 2026',
          program: 'Bootcamp Fullstack Software Engineering',
          description: 'Fullstack software engineering bootcamp focused on modern web development and professional software engineering practice.',
          logoSrc: '/assets/img/Revou.png',
          logoAlt: 'RevoU logo',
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
          linkLabel: 'Code',
          linkHref: 'https://github.com/Revou-FSSE-Oct25/milestone-3-BudiArief2806.git',
        },
        {
          title: 'RevoBank Backend API',
          subtitle: '',
          group: 'RevoU',
          category: 'Backend System',
          period: 'Mar 2026 - Apr 2026',
          tone: 'purple',
          imageHref: '/assets/img/RevoBank%20Backend%20API.png',
          galleryImages: [
            {
              src: '/assets/img/RevoBank%20Backend%20API.png',
              alt: 'RevoBank Backend API project preview',
              caption: 'Backend API preview for secure digital banking services.',
            },
          ],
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
          linkHref: 'https://github.com/Revou-FSSE-Oct25/milestone-4-BudiArief2806.git',
        },
        {
          title: 'DIABSTROK HOSPITAL',
          subtitle: '',
          group: 'RevoU',
          category: 'Backend System',
          period: 'Jan 2026 - May 2026',
          tone: 'purple',
          imageHref: '/assets/img/BE%20diabstroke.png',
          galleryImages: [
            {
              src: '/assets/img/BE%20diabstroke.png',
              alt: 'DBeaver database table view for the DIABSTROK Hospital backend',
              caption: 'Backend database preview for doctor room availability data.',
            },
          ],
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
          imageHref: '/assets/img/FE%20diabstroke.png',
          galleryImages: [
            {
              src: '/assets/img/FE%20diabstroke.png',
              alt: 'DIABSTROK Hospital frontend web application preview',
              caption: 'Frontend application preview for DIABSTROK Hospital services.',
            },
          ],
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
          imageHref: '/assets/img/HSSE.png',
          galleryImages: [
            {
              src: '/assets/img/HSSE.png',
              alt: 'HSSE practice preview for Shell Deltamas Shift Operations',
              caption: 'HSSE practice and shift operations preview.',
            },
          ],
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
          imageHref: '/assets/img/Shell%20Customer%20Service%20%26%20Mechanic%20Support.png',
          galleryImages: [
            {
              src: '/assets/img/Shell%20Customer%20Service%20%26%20Mechanic%20Support.png',
              alt: 'Shell Customer Service and Mechanic Support preview',
              caption: 'Customer service and mechanic support preview.',
            },
          ],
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
          video: {
            src: '/assets/video/Mobile%20Hardware%20Repair%20Learning.mp4',
            title: 'Mobile Hardware Repair Learning demo video',
            caption: 'Demo video for mobile hardware repair learning.',
          },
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
        {
          title: 'IoT Face Recognition Attendance System',
          subtitle:
            'Personal project focused on IoT, computer vision, and automated attendance management using Raspberry Pi.',
          group: 'Personal',
          category: 'IoT System',
          period: 'Completed',
          tone: 'cyan',
          video: {
            src: '/assets/video/IoT%20Face%20Recognition%20Attendance%20System.mp4',
            title: 'IoT Face Recognition Attendance System demo video',
            caption: 'Demo video for the IoT face recognition attendance system.',
          },
          highlights: [
            'Developed an IoT-based attendance system using Raspberry Pi 4B with PIN authentication and face recognition verification.',
            'Implemented computer vision using OpenCV and LBPH Face Recognition to identify registered users through camera input.',
            'Built a web-based interface using Flask for user authentication, attendance monitoring, and system interaction.',
            'Integrated Google Sheets using Google Apps Script to automatically record attendance data, timestamps, and captured images.',
          ],
          metrics: [
            { value: 'IoT', label: 'Development' },
            { value: 'Vision', label: 'Computer Vision' },
            { value: 'Python', label: 'Programming' },
            { value: 'Hardware', label: 'Integration' },
            { value: 'Database', label: 'Management' },
          ],
          stack: [
            'IoT System',
            'Raspberry Pi',
            'Computer Vision',
            'OpenCV',
            'Face Recognition',
            'Python',
            'Flask',
            'Google Sheets API',
          ],
        },
      ],
      experience: [
        {
          role: 'Shift Manager',
          company: 'SPBU SHELL Deltamas',
          period: 'May 2023 - Oct 2025',
          tone: 'purple',
          achievements: [
            'Led daily station operations with responsibility for workforce planning, schedule management, task delegation, and operational coordination to support consistent team performance.',
            'Delivered SOP and HSSE guidance to employees to improve safety awareness, work discipline, and compliance with company standards.',
            'Created and enforced an internal no-smoking rule in the work area after identifying unsafe habits, helping reduce safety risks and build a safer work environment.',
            'Monitored customer service quality, workplace cleanliness, and team readiness to maintain daily operational standards and service consistency.',
          ],
        },
        {
          role: 'Kasir & Mechanic',
          company: 'SPBU SHELL Deltamas',
          period: 'Apr 2022 - Apr 2023',
          tone: 'violet',
          achievements: [
            'Delivered accurate and efficient customer transactions while maintaining service quality, speed, and customer satisfaction.',
            'Assisted customers by recommending suitable products and promotions to support better sales and customer needs.',
            'Supported basic mechanic-related services and helped maintain smooth daily station operations.',
            'Maintained station cleanliness, product availability, and service standards to create a safe, organized, and positive customer experience.',
          ],
        },
        {
          role: 'Office boy / Helper',
          company: 'PT Abdi Metal Engineering',
          period: 'May 2020 - May 2021',
          tone: 'cyan',
          achievements: [
            'Maintained workplace cleanliness and organization to support a safe, clean, and comfortable working environment.',
            'Prepared rooms, tools, and work equipment to ensure daily office and operational activities ran smoothly.',
            'Supported employees and coworkers with operational needs to improve workplace efficiency.',
            'Ensured workplace organization and facility readiness to support uninterrupted day-to-day operations.',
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
          title: 'Languages',
          subtitle: 'Communication',
          count: 2,
          tone: 'cyan',
          skills: ['Bahasa Indonesia', 'English basic'],
        },
      ],
      technicalSkillGroups: [
        {
          title: 'Programming Languages',
          icon: '</>',
          skills: [
            { name: 'JavaScript', badge: 'JS', iconSrc: '/assets/img/JavaScript.png' },
            { name: 'TypeScript', badge: 'TS', iconSrc: '/assets/img/TypeScript.png' },
          ],
        },
        {
          title: 'Frontend Frameworks',
          icon: 'R',
          skills: [
            { name: 'ReactJs', badge: 'R', iconSrc: '/assets/img/React.png' },
            { name: 'NextJs', badge: 'N', iconSrc: '/assets/img/next.png' },
            { name: 'Tailwind', badge: '~', iconSrc: '/assets/img/tailwind.png' },
          ],
        },
        {
          title: 'Backend Frameworks',
          icon: 'N',
          skills: [{ name: 'NestJs', badge: 'N', iconSrc: '/assets/img/nest.png' }],
        },
        {
          title: 'Database Management',
          icon: 'DB',
          skills: [
            { name: 'PostgreSQL', badge: 'PG', iconSrc: '/assets/img/PostgreSQL.png' },
            { name: 'Prisma ORM', badge: '△', iconSrc: '/assets/img/Prisma.png' },
            { name: 'Supabase', badge: 'S', iconSrc: '/assets/img/Supabase.png' },
          ],
        },
        {
          title: 'Version Control System',
          icon: 'G',
          skills: [{ name: 'Git', badge: 'G', iconSrc: '/assets/img/Git.png' }],
        },
        {
          title: 'Cloud & Deployment',
          icon: 'CL',
          skills: [
            { name: 'Railway', badge: 'R', iconSrc: '/assets/img/Railway.png' },
            { name: 'Netlify', badge: 'N', iconSrc: '/assets/img/Netlify.png' },
            { name: 'Vercel', badge: 'V', iconSrc: '/assets/img/Vercel.png' },
          ],
        },
        {
          title: 'Software Development Tools',
          icon: 'TL',
          skills: [
            { name: 'Postman', badge: 'P', iconSrc: '/assets/img/postman.png' },
            { name: 'Swagger', badge: '{}', iconSrc: '/assets/img/swagger.png' },
          ],
        },
      ],
      certifications: [
        {
          title: 'Full-Stack Software Engineering',
          issuer: 'RevoU',
          period: 'Jun 2026',
          tone: 'purple',
          linkHref: 'https://drive.google.com/file/d/1ut7k0IHl5iafrRgrzT8SgTSGRFnKIrEJ/view?usp=sharing',
        },
        {
          title: 'Database Design - English',
          issuer: 'Oracle Academy',
          period: 'Mar 2026',
          tone: 'cyan',
          linkHref: 'https://drive.google.com/file/d/12EsEFjopJv6vsNzdF20mvLVu1gFcCGUB/view?usp=sharing',
        },
        {
          title: 'Java Programming - English',
          issuer: 'Oracle Academy',
          period: 'Mar 2026',
          tone: 'violet',
          linkHref: 'https://drive.google.com/file/d/1Vkvl1GKW53faqRSz_Hea5up6hXfaHQST/view?usp=sharing',
        },
        {
          title: 'Best Employee Award',
          issuer: 'SPBU SHELL Deltamas 2024',
          period: '2024',
          tone: 'purple',
          linkHref: 'https://drive.google.com/file/d/1zGUQaS2wPrMZm-jJwIS3HeckpA1onoTc/view?usp=drive_link',
        },
      ],
      interests: [],
      contact: [
        { label: 'Email', href: 'mailto:arifbudi2806@gmail.com' },
        { label: 'Phone', href: 'tel:087777282806' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arief-budianto/' },
        { label: 'GitHub', href: 'https://github.com/BudiArief2806' },
      ],
    };
  }
}
