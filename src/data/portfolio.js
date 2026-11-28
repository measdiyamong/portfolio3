export const profile = {
  name: 'Meas Diyamong',
  role: 'Web Developer',
  email: 'diyamong2005@gmail.com',
  location: 'Cambodia',
  github: 'https://github.com/Rocki2z',
  instagram: 'https://www.instagram.com/mdm.rocki_/',
  tiktok: 'https://www.tiktok.com/@rocki29mdm',
}

export const projects = [
  {
    number: '01',
    slug: 'clothing-store',
    title: 'ClothingStore API',
    category: 'BACKEND DEVELOPMENT',
    year: '2026',
    type: 'REST API',
    preview: 'api',
    image: '/images/project-clothing-store.jpg',
    tags: ['ASP.NET Core', 'C#', 'PostgreSQL'],
    summary: 'A clothing store API for product management, built with ASP.NET Core and PostgreSQL.',
    overview: 'ClothingStoreAPI is a backend project that provides REST API endpoints for managing clothing-store data. Entity Framework Core connects the application to a PostgreSQL database through Npgsql.',
    role: 'Backend Developer',
    architecture: ['HTTP Requests', 'ASP.NET Core API', 'Entity Framework Core', 'PostgreSQL'],
    features: [
      'Product management with CRUD operations',
      'Entity Framework Core database integration',
      'PostgreSQL data storage through Npgsql',
      'JWT authentication and protected endpoints',
      'API documentation with Swagger / OpenAPI',
    ],
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'Npgsql', 'PostgreSQL', 'JWT', 'Swagger'],
    repoUrl: 'https://github.com/Rocki2z/ClothingStoreAPI',
    learning: 'This project helped me practice REST API design, dependency injection, database integration with Entity Framework Core, and JWT-based authorization.',
  },
  {
    number: '02',
    slug: 'hotel-booking',
    title: 'Hotel Booking System',
    category: 'FULL-STACK DEVELOPMENT',
    year: '2026',
    type: 'FULL-STACK WEB APP',
    preview: 'hotel',
    image: '/images/project-hotel-booking.jpg',
    tags: ['React', 'ASP.NET Core', 'PostgreSQL'],
    summary: 'A full-stack hotel booking project connecting a React frontend with an ASP.NET Core API and PostgreSQL.',
    overview: 'The Hotel Booking System combines a React frontend with an ASP.NET Core backend and PostgreSQL database. The application covers hotel and room discovery, availability search, booking management, and secure access.',
    role: 'Full-stack Developer',
    architecture: ['React Frontend', 'ASP.NET Core Web API', 'Entity Framework Core', 'PostgreSQL'],
    features: [
      'Hotel and room discovery',
      'Room availability search',
      'Booking creation and management',
      'JWT authentication and role-based authorization',
      'Payment and cancellation workflow',
      'API security and error handling',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'ASP.NET Core', 'C#', 'Entity Framework Core', 'PostgreSQL', 'JWT'],
    repositories: [
      { label: 'Frontend Repository', url: 'https://github.com/Rocki2z/HotelBookingFrontend' },
      { label: 'Backend Repository', url: 'https://github.com/Rocki2z/HotelBookingAPI' },
    ],
    learning: 'This project gave me practice connecting a frontend to a REST API, structuring backend services, handling authentication, and working with a relational database.',
  },
  {
    number: '03',
    slug: 'cinema-management',
    title: 'Cinema Management System',
    category: 'FULL-STACK DEVELOPMENT',
    year: '2026',
    type: 'DASHBOARD & API',
    preview: 'cinema',
    image: '/images/project-cinema.jpg',
    tags: ['React', 'Node.js', 'TypeScript'],
    summary: 'A cinema management and booking project with an admin dashboard and backend API.',
    overview: 'This full-stack project combines an admin dashboard with a backend API for cinema operations. Its features include movie management, authentication, booking workflows, ticketing, and payment flow integration.',
    role: 'Full-stack Developer',
    architecture: ['React Admin Dashboard', 'REST API', 'Node.js Backend', 'PostgreSQL'],
    features: [
      'Cinema and movie management',
      'Admin dashboard interface',
      'User registration and authentication',
      'OTP-based login verification',
      'Role-based access control',
      'Movie booking workflow and QR ticket generation',
      'Payment workflow integration',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'REST API', 'PostgreSQL', 'JWT'],
    repositories: [
      { label: 'Frontend Repository', url: 'https://github.com/SeanglyDev/Cinema-DashboardUI' },
      { label: 'Backend Repository', url: 'https://github.com/SeanglyDev/Cinema-Backend' },
    ],
    learning: 'This project helped me understand full-stack application structure, frontend and backend integration, authentication flows, role permissions, and relational data.',
  },
]

export const skills = [
  { title: 'Web development', items: ['HTML & CSS', 'JavaScript', 'React', 'Angular', 'Responsive layouts'] },
  { title: 'Backend & APIs', items: ['C# / ASP.NET Core', 'Node.js', 'PHP', 'REST API design', 'Entity Framework Core'] },
  { title: 'Databases & tools', items: ['PostgreSQL', 'MySQL (learning)', 'Oracle Database (learning)', 'Git / GitHub', 'Swagger / Postman'] },
]

export const experience = [
  {
    date: '2026',
    title: 'Content Creator',
    company: 'ZANDO',
    detail: 'Created fashion and lifestyle content and explored brand-focused visual storytelling. This experience strengthened my creative communication and attention to presentation.',
  },
]

export const education = [
  { date: '2023 — 2026', title: 'Management Information Systems', place: 'SETEC Institute' },
]
