const express = require('express');
const router = express.Router();

const projects = [
  {
    slug: 'online-learning-portal',
    number: '01',
    title: 'Online Learning Portal',
    description: 'A full-featured e-learning platform.',
    hero: 'A full-featured e-learning platform built for modern education. Students can enroll in courses, track progress, and earn certifications while instructors manage content and assessments through an intuitive dashboard.',
    features: [
      'Course creation & management dashboard',
      'Video lecture streaming',
      'Interactive quizzes & assignments',
      'Real-time progress tracking',
      'Certificate generation',
      'Student & instructor roles',
    ],
    tech: [
      'React.js & Redux for frontend',
      'Node.js & Express for backend',
      'MongoDB for database',
      'AWS S3 for video storage',
      'JWT authentication',
      'Stripe for payments',
    ],
    outcome: 'Successfully deployed to production with 500+ active users. The platform handles 1000+ concurrent learners during peak hours with 99.9% uptime.',
  },
  {
    slug: 'baked-items',
    number: '02',
    title: 'Baked Items Website',
    description: 'An elegant storefront for a bakery business.',
    hero: 'An elegant storefront for a bakery business. The site showcases a curated menu of artisanal breads, pastries, and cakes with a seamless online ordering system and responsive design.',
    features: [
      'Product catalog with categories',
      'Online ordering & cart system',
      'Pickup & delivery options',
      'Daily specials banner',
      'Gallery of baked goods',
      'Mobile-responsive design',
    ],
    tech: [
      'HTML5, CSS3, JavaScript',
      'Sass for styling',
      'Shopify integration',
      'Stripe payment gateway',
      'Cloudinary for image optimization',
      'Netlify for hosting',
    ],
    outcome: 'The website launched successfully and increased online orders by 40% within the first month. The clean design and streamlined checkout process received positive feedback from customers.',
  },
  {
    slug: 'versatile-solar',
    number: '03',
    title: 'Versatile Solar',
    description: 'An interactive website for solar installation services.',
    hero: 'An interactive website for solar installation services. Visitors can explore solar solutions, calculate potential savings, and request custom quotes through an engaging, data-driven interface.',
    features: [
      'Solar savings calculator',
      'Installation portfolio gallery',
      'Custom quote request form',
      'Service area map',
      'Testimonials & reviews',
      'SEO-optimized content',
    ],
    tech: [
      'Next.js & React for frontend',
      'Tailwind CSS for styling',
      'Google Maps API integration',
      'Formspree for form handling',
      'Framer Motion for animations',
      'Vercel for deployment',
    ],
    outcome: 'The website generated over 150 qualified leads in its first quarter. The interactive calculator became a key conversion tool, and the site consistently ranks on the first page of Google for local solar searches.',
  },
];

router.get('/', (req, res) => {
  res.render('index', {
    name: 'Hamid Mahmood',
    tagline: 'Versatile Development',
    projects,
  });
});

router.get('/project/:slug', (req, res) => {
  const project = projects.find(p => p.slug === req.params.slug);
  if (!project) {
    return res.status(404).send('Project not found');
  }
  res.render('project', {
    name: 'Hamid Mahmood',
    tagline: 'Versatile Development',
    project,
    projects,
  });
});

module.exports = router;
