export const siteConfig = {
  name: 'Engineering Log',
  description: 'Personal website of an engineering student - blog, projects, and documentation',
  url: 'https://your-domain.com',
  ogImage: '/og-image.png',
  author: {
    name: 'Your Name',
    email: 'your.email@example.com',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Projects', href: '/projects' },
    { label: 'Docs', href: '/docs' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
    email: 'mailto:your.email@example.com',
  },
  sidebar: {
    blog: {
      categories: ['All', 'Engineering', 'Programming', 'Electronics', 'Thoughts'],
      tags: ['rust', 'python', 'c++', 'embedded', 'web', 'ml', 'hardware', 'signals'],
    },
  },
};