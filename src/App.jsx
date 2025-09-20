import React, { useState, useEffect } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [statusMessage, setStatusMessage] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('Sending...');
    
    setTimeout(() => {
      setStatusMessage('✅ Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatusMessage(''), 3000);
    }, 1000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projects = [
    {
      image: '/images/eimage.png',
      title: 'E-commerce Website',
      description: 'I developed a fully functional e-commerce website tailored for a supermarket, designed to provide a seamless online shopping experience. Built using HTML, CSS (Bootstrap), and JavaScript.',
      link: 'https://kowsalya2025.github.io/doorstep30-5/homepage.html'
    },
    {
      image: '/images/pro2.png',
      title: 'Food Ordering Website',
      description: 'I created a responsive online food ordering website designed for restaurants. The platform allows adding items to cart and placing orders with real-time pricing.',
      link: 'https://kowsalya2025.github.io/projectkitchen/kitchenfigma/firstpage.html'
    },
    {
      image: '/images/pro33.png',
      title: 'Super Market - Billing',
      description: 'Features product listings, cart management, dynamic billing with tax calculations, and secure checkout system with invoice generation.',
      link: 'https://kowsalya2025.github.io/billing/invoiceweb/firstpage.html'
    },
    {
      image: '/images/pro44.png',
      title: 'Portfolio Website',
      description: 'Personal portfolio website showcasing skills, projects, and achievements. Clean responsive UI with smooth animations and project gallery.',
      link: '#'
    },
    {
      image: '/images/pro55.png',
      title: 'Herbal Products Website',
      description: 'Online herbal product website promoting natural wellness products. Features Ayurvedic oils, teas, powders with health benefits.',
      link: 'https://kowsalya2025.github.io/herbalweb30/herbalweb/homepage.html'
    },
    {
      image: '/images/pro66.png',
      title: 'Baby Products Website',
      description: 'Baby Products e-commerce focusing on user experience. Includes homepage, product sections, and category filters.',
      link: 'https://babyproject.onrender.com'
    }
  ];

  const skills = [
    { name: 'HTML', percentage: 85 },
    { name: 'CSS', percentage: 75 },
    { name: 'JavaScript', percentage: 45 },
    { name: 'Bootstrap', percentage: 50 },
    { name: 'VS Code', percentage: 75 },
    { name: 'GitHub', percentage: 50 },
    { name: 'Figma', percentage: 40 }
  ];

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet" />
      <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      
      <div className="min-h-screen bg-gray-50 font-sans scroll-smooth">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full bg-blue-900 z-50 shadow-lg">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="text-white text-2xl font-bold">
                Kowsalya<span className="text-orange-500">.</span>
              </div>
              <ul className="hidden md:flex space-x-8">
                <li><a href="#about" className="text-white hover:text-orange-500 transition-colors duration-300">About</a></li>
                <li><a href="#skills" className="text-white hover:text-orange-500 transition-colors duration-300">Skills</a></li>
                <li><a href="#projects" className="text-white hover:text-orange-500 transition-colors duration-300">Work</a></li>
                <li><a href="#contact" className="text-white hover:text-orange-500 transition-colors duration-300">Contact</a></li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 pt-20">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-xl text-pink-600 mb-4 font-medium">Hello, I'm</h3>
                <h1 className="text-4xl md:text-6xl text-blue-900 mb-4 font-bold animate-pulse">
                  Kowsalya S
                </h1>
                <h2 className="text-2xl md:text-3xl text-gray-600 mb-6">Web Developer</h2>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                  Crafting beautiful, responsive digital experiences that drive results
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a href="#contact" className="px-8 py-3 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                    Hire Me
                  </a>
                  <a href="#projects" className="px-8 py-3 border-2 border-blue-900 text-blue-900 rounded-full font-semibold hover:bg-blue-50 transform hover:-translate-y-1 transition-all duration-300">
                    View Work
                  </a>
                </div>
              </div>
              
              <div className="flex-1 flex justify-center">
                <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl animate-pulse">
                  <img src="/images/kowsidp1.JPG" alt="Kowsalya" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-600 animate-bounce">
            <div className="flex flex-col items-center">
              <span className="text-sm mb-2">Scroll Down</span>
              <div className="w-5 h-5 border-b-2 border-r-2 border-gray-600 transform rotate-45"></div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="w-full py-20 bg-white">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto hover:scale-110 transition-transform duration-300">
                  <i className='bx bx-code-alt text-3xl text-pink-600'></i>
                </div>
                <h3 className="text-xl text-blue-900 mb-4 font-semibold text-center">Clean Code</h3>
                <p className="text-gray-600 text-center">Semantic, maintainable code following best practices</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto hover:scale-110 transition-transform duration-300">
                  <i className='bx bx-devices text-3xl text-pink-600'></i>
                </div>
                <h3 className="text-xl text-blue-900 mb-4 font-semibold text-center">Responsive Design</h3>
                <p className="text-gray-600 text-center">Pixel-perfect across all devices and screen sizes</p>
              </div>
            </div>

            <div className="max-w-4xl mx-auto text-center">
              <p className="text-xl text-gray-700 mb-12 leading-relaxed">
                With a passion for creating intuitive user experiences, I specialize in building modern web applications that are both visually stunning and highly functional. My approach combines technical expertise with an eye for design.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['Strong problem-solving skills', 'Detail-oriented perfectionist', 'Excellent communication', 'Continuous learner'].map((trait, index) => (
                  <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-pink-600">
                    <i className='bx bx-check-circle text-2xl text-pink-600 mr-4'></i>
                    <span className="text-gray-700 font-medium">{trait}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="w-full py-20 bg-gray-50">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center text-red-500 mb-16 relative">
              My Skills
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-red-500 rounded mt-4"></div>
            </h2>
            
            <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-2xl p-8 lg:p-12 text-white shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  {skills.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-lg">{skill.name}</span>
                        <span className="text-cyan-400 font-bold">{skill.percentage}%</span>
                      </div>
                      <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
                        <div 
                          className="h-3 bg-gradient-to-r from-pink-600 to-cyan-400 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center">
                  <img 
                    src="/images/vetriabout.png" 
                    alt="Skills Illustration" 
                    className="rounded-lg shadow-xl hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="w-full py-20 bg-white">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center text-red-500 mb-16 relative">
              My Projects
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-red-500 rounded mt-4"></div>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="aspect-w-16 aspect-h-9">
                    <img src={project.image} alt={project.title} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                      <p className="text-sm mb-4 line-clamp-3">{project.description}</p>
                      <a 
                        href={project.link} 
                        className="inline-block px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg hover:bg-opacity-30 transition-all duration-300"
                      >
                        View Project
                      </a>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-blue-900 mb-2">{project.title}</h4>
                    <p className="text-gray-600 text-sm">{project.description.substring(0, 100)}...</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-20 bg-gray-50">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 ">
              {/* Contact Form */}
              <div className="bg-blue-800 text-white p-8 rounded-2xl shadow-2xl">
                <h2 className="text-3xl font-bold text-cyan-400 mb-2 text-center">
                  Contact Me
                </h2>
                <div className="w-20 h-1 bg-pink-600 mx-auto mb-6"></div>
                <p className="mb-8 text-center opacity-90">Get in touch for any inquiries or collaboration opportunities.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 rounded-lg border-none text-black focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 rounded-lg border-none text-black focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                  />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 rounded-lg border-none text-black focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
                  />
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 rounded-lg border-none text-black focus:ring-2 focus:ring-cyan-400 resize-none transition-all duration-300"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full p-3 bg-cyan-400 text-white-900 rounded-lg font-bold hover:bg-cyan-300 transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                  >
                    Send Message
                  </button>
                  {statusMessage && (
                    <p className="text-center text-green-400 mt-4">{statusMessage}</p>
                  )}
                </form>
              </div>

              {/* Contact Info */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-blue-900 border-b-2 border-pink-600 pb-3 mb-8 text-center">
                  KOWSALYA S
                </h2>
                <div className="space-y-6 text-center text-xl">
                  <div>
                    <h3 className="font-semibold text-cyan-600 mb-2">Address:</h3>
                    <p className="text-gray-700">
                      Sirunallikovil Po<br/>
                      Paramathi Velur Tk<br/>
                      Namakkal Dt
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-cyan-600 mb-2">Mobile:</h3>
                    <p className="text-gray-700">+91 9342245971</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-cyan-600 mb-2">Email:</h3>
                    <p className="text-gray-700">kowsalyacse1992@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full bg-blue-900 text-white py-12">
          <div className="w-full px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-7xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">Kowsalya</h3>
              <p className="mb-8 text-lg opacity-90">Connect with me:</p>
              
              <div className="flex justify-center space-x-6 mb-8">
                {[
                  { href: "https://www.linkedin.com/feed/?trk=404_page", icon: "bxl-linkedin" },
                  { href: "https://facebook.com/Kowsi Selva", icon: "bxl-facebook" },
                  { href: "https://instagram.com/skowsi2021", icon: "bxl-instagram" },
                  { href: "https://github.com/kowsalya2025", icon: "bxl-github" }
                ].map((social, index) => (
                  <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-xl hover:scale-110 hover:shadow-lg transition-all duration-300">
                    <i className={`bx ${social.icon}`}></i>
                  </a>
                ))}
              </div>
              
              <p className="text-pink-400">© Kowsalya. All Rights Reserved</p>
            </div>
          </div>
        </footer>

        {/* WhatsApp Float Button */}
        <a 
          href="https://wa.me/919342245971" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 animate-pulse z-50"
          aria-label="Chat on WhatsApp"
        >
          <i className='bx bxl-whatsapp'></i>
        </a>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 w-12 h-12 bg-pink-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 z-50"
            aria-label="Scroll to top"
          >
            <i className='bx bx-chevron-up text-xl'></i>
          </button>
        )}
      </div>
    </>
  );
}

export default App;