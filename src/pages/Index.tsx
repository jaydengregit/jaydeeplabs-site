import { Code2, Database, TestTube, Wrench, Award, Trophy, Star, Mail, Cloud, GitBranch, Quote, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Index() {
  const programmingSkills = [
    { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "Grails", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grails/grails-plain.svg" },
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg" },
    { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  ];

  const awards = [
    { 
      title: "Excellence Awards", 
      description: "Received 4 awards for excellent performance",
      icon: Trophy
    },
    { 
      title: "Top Rank in CDAC Acts", 
      description: "Achieved top rank in CDAC Acts program",
      icon: Star
    },
    { 
      title: "University Topper", 
      description: "Secured top position in university examinations",
      icon: Award
    },
    { 
      title: "Best Student Award", 
      description: "Best student award at CDAC, Center Pune",
      icon: Trophy
    },
  ];

  const frameworks = [
    { name: "Electron JS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg" },
    { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
    { name: "Ionic", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg" },
    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Nest.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" },
    { name: "MEAN Stack", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  ];

  const searchExpertise = [
    { name: "Elasticsearch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg" },
    { name: "Solr", logo: "https://solr.apache.org/theme/images/identity/Solr_Logo_on_white.png" },
    { name: "DtSearch", logo: "https://ui-avatars.com/api/?name=DtSearch&size=128&background=4F46E5&color=fff&bold=true" },
    { name: "Lucene", logo: "https://lucene.apache.org/theme/images/lucene/lucene_logo_green_300.png" },
  ];

  const testingTools = [
    { name: "Selenium", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg" },
    { name: "JMeter", logo: "https://jmeter.apache.org/images/logo.svg" },
  ];

  const cloudInfrastructure = [
    { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Google Cloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
    { name: "AWS Serverless", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
    { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
  ];

  const devOpsTools = [
    { name: "GitHub Actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg" },
    { name: "Circle CI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/circleci/circleci-plain.svg" },
    { name: "Puppet", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/puppet/puppet-original.svg" },
    { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
  ];

  const testimonials = [
    {
      initials: "M.S.",
      industry: "Healthcare & Life Sciences",
      text: "Jaydeep transformed our patient data management system, reducing processing time by 60% and enabling real-time analytics that directly improved care delivery. His expertise in scalable architecture was game-changing for our operations."
    },
    {
      initials: "R.K.",
      industry: "Financial Services & FinTech",
      text: "His work on our payment processing platform was exceptional. He built a robust, secure system that handles millions of transactions daily with zero downtime. The scalability and security measures he implemented exceeded all expectations."
    },
    {
      initials: "A.T.",
      industry: "E-commerce & Retail",
      text: "Jaydeep's product data management solution revolutionized how we handle inventory across multiple channels. The automated synchronization saved us countless hours and virtually eliminated data discrepancies. ROI was visible within weeks."
    },
    {
      initials: "L.C.",
      industry: "Education & E-Learning",
      text: "The chatbot solution he developed transformed our student support operations. Response times dropped by 75%, and student satisfaction scores increased significantly. His AI integration was both innovative and practical."
    },
    {
      initials: "D.P.",
      industry: "Logistics & Supply Chain",
      text: "The geo-spatial tracking platform delivered unprecedented visibility into our operations. Real-time analytics and predictive insights enabled us to optimize routes and reduce costs by 30%. Truly transformative work."
    },
    {
      initials: "J.W.",
      industry: "Manufacturing & Industry",
      text: "His Tableau dashboards gave us insights we never knew we needed. The custom visualizations and real-time reporting completely changed how our leadership makes decisions. Data-driven strategy is now our competitive advantage."
    },
    {
      initials: "S.M.",
      industry: "Social Media & Entertainment",
      text: "Jaydeep built our streaming platform from the ground up with flawless execution. The serverless architecture scales beautifully, and the subscriber management system works seamlessly. His attention to detail was remarkable."
    },
    {
      initials: "K.R.",
      industry: "Public Sector & Government",
      text: "The security monitoring platform he customized dramatically improved our threat detection capabilities. His integration work was thorough, and the automated compliance reporting saved our team hundreds of hours monthly."
    }
  ];

  const projects = [
    {
      id: "geo-spatial-app",
      name: "Geo Spatial App",
      description: "Big data-driven geo-spatial tracking platform with real-time analytics and predictive insights.",
      category: "Logistics & Supply Chain",
      image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&h=600&fit=crop"
    },
    {
      id: "file-analytics-service",
      name: "File Analytics As a Service",
      description: "Scalable file metadata analytics platform processing millions of files in minutes with real-time insights.",
      category: "Data Analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      id: "job-intelligence-engine",
      name: "Job Intelligence & Proposal Engine",
      description: "Chrome extension with AI-powered proposal generation and portfolio matching.",
      category: "Business Automation",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
    },
    {
      id: "chatbot-fisheries",
      name: "Next-Gen Chatbot for Fisheries",
      description: "AI-powered chatbot for regulatory queries and marine data assistance.",
      category: "Government & Public Sector",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop"
    },
    {
      id: "wazuh-customization",
      name: "Wazuh Security Platform",
      description: "Customized security monitoring with enhanced threat detection and compliance.",
      category: "Cybersecurity",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop"
    },
    {
      id: "scraping-platform",
      name: "Enterprise Scraping Platform",
      description: "Scalable data extraction platform with AWS services and automated workflows.",
      category: "Data Engineering",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      id: "social-media-platform",
      name: "Social Media Platform",
      description: "Real-time user engagement platform with optimized backend performance.",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop"
    },
    {
      id: "streaming-platform",
      name: "Streaming Platform",
      description: "Subscriber-based streaming with live broadcasting and video-on-demand.",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop"
    },
    {
      id: "product-data-management",
      name: "360° Product Data Management",
      description: "Serverless multi-store product sync with real-time updates.",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
    },
    {
      id: "tableau-dashboards",
      name: "Tableau Analytics Suite",
      description: "Custom dashboards with 30+ metrics for enterprise decision-making.",
      category: "Business Intelligence",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-chart-1/10" />
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  Senior Software Engineer
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-orange-500/10 to-orange-600/10 text-orange-600 dark:text-orange-400 rounded-full text-sm font-medium border border-orange-500/20">
                  AWS Certified Solutions Architect
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-balance leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Jaydeep Dengre</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                17+ years of professional experience in developing high-performing and scalable applications with expertise in modern technologies and frameworks.
              </p>
              <div className="flex items-center gap-2 text-lg">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:jay@jaydeeplabs.com" className="text-foreground hover:text-primary transition-colors">
                  jay@jaydeeplabs.com
                </a>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#expertise"
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  View Expertise
                </a>
                <a
                  href="mailto:jay@jaydeeplabs.com"
                  className="px-8 py-4 border-2 border-border rounded-lg font-medium hover:bg-secondary transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Get In Touch
                </a>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
                <img
                  src="https://cdn.hercules.app/file_yjNuRF32T2StDIpn1Hf7oH1A"
                  alt="Jaydeep Dengre - Senior Software Engineer"
                  className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-2xl ring-4 ring-background"
                />
                <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-2xl shadow-xl border border-border">
                  <img
                    src="https://images.credly.com/size/340x340/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png"
                    alt="AWS Certified Solutions Architect"
                    className="w-24 h-24 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-20 bg-gradient-to-r from-primary/5 via-accent/5 to-chart-1/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }} />
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-8 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border border-primary/20 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-2">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">17+</div>
              <div className="text-muted-foreground font-medium">Years Experience</div>
            </div>
            <div className="text-center space-y-4 p-8 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border border-accent/20 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mb-2">
                <Code2 className="w-8 h-8 text-accent" />
              </div>
              <div className="text-5xl font-bold bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">20+</div>
              <div className="text-muted-foreground font-medium">Technologies Mastered</div>
            </div>
            <div className="text-center space-y-4 p-8 bg-gradient-to-br from-chart-1/10 to-chart-1/5 rounded-2xl border border-chart-1/20 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-chart-1/20 rounded-full mb-2">
                <Star className="w-8 h-8 text-chart-1" />
              </div>
              <div className="text-5xl font-bold bg-gradient-to-r from-chart-1 to-chart-2 bg-clip-text text-transparent">100+</div>
              <div className="text-muted-foreground font-medium">Projects Delivered</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }} />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">About Me</h2>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  With over 17 years of professional experience, I specialize in developing high-performing and scalable applications across various platforms and technologies. My expertise spans from backend systems with Java and Node.js to modern frontend frameworks like React and Angular.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I excel at debugging complex issues and leverage cutting-edge AI tools including ChatGPT and other AI-powered development tools to enhance productivity and code quality. My comprehensive skill set allows me to architect, develop, and deploy enterprise-grade solutions that meet modern business demands.
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop"
                  alt="Development"
                  className="relative rounded-2xl shadow-2xl w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards and Achievements Section */}
      <section className="py-20 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Awards & Achievements</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Recognition for excellence in academics and professional performance
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => {
              const IconComponent = award.icon;
              const gradients = [
                "from-primary/10 to-primary/5 border-primary/20",
                "from-accent/10 to-accent/5 border-accent/20",
                "from-chart-1/10 to-chart-1/5 border-chart-1/20",
                "from-chart-2/10 to-chart-2/5 border-chart-2/20"
              ];
              const iconColors = ["text-primary", "text-accent", "text-chart-1", "text-chart-2"];
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${gradients[index % 4]} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-4 bg-white/50 dark:bg-black/20 rounded-xl shrink-0 shadow-lg`}>
                      <IconComponent className={`w-8 h-8 ${iconColors[index % 4]}`} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{award.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{award.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise Sections */}
      <section id="expertise" className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Technical Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive experience across multiple domains of software development
            </p>
          </div>

          <div className="space-y-16">
            {/* Programming Expertise */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl shadow-lg">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Programming Expertise</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {programmingSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-16 h-16 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="font-medium text-center">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-accent to-chart-1 rounded-xl shadow-lg">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">Frameworks</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {frameworks.map((framework) => (
                  <div
                    key={framework.name}
                    className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
                  >
                    <img
                      src={framework.logo}
                      alt={framework.name}
                      className="w-16 h-16 object-contain dark:invert"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="font-medium text-center">{framework.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Search Expertise */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-chart-1 to-chart-2 rounded-xl shadow-lg">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-chart-1 to-chart-2 bg-clip-text text-transparent">Search Expertise</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {searchExpertise.map((tech) => (
                  <div
                    key={tech.name}
                    className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
                  >
                    {tech.logo && (
                      <div className="w-16 h-16 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg p-2">
                        <img
                          src={tech.logo}
                          alt={tech.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    )}
                    <span className="font-medium text-center text-lg">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cloud & Infrastructure */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-chart-3 to-chart-4 rounded-xl shadow-lg">
                  <Cloud className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-chart-3 to-chart-4 bg-clip-text text-transparent">Cloud & Infrastructure</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {cloudInfrastructure.map((tech) => (
                  <div
                    key={tech.name}
                    className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
                  >
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-16 h-16 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="font-medium text-center">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DevOps */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-chart-4 to-chart-5 rounded-xl shadow-lg">
                  <GitBranch className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-chart-4 to-chart-5 bg-clip-text text-transparent">DevOps</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {devOpsTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
                  >
                    <img
                      src={tool.logo}
                      alt={tool.name}
                      className="w-16 h-16 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="font-medium text-center">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Automated Testing */}
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-chart-2 to-primary rounded-xl shadow-lg">
                  <TestTube className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">Automated Testing</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {testingTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-4"
                  >
                    {tool.logo && (
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className="w-16 h-16 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                    <span className="font-medium text-center text-lg">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real impact across industries
            </p>
          </div>
          <div className="max-w-4xl mx-auto relative">
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-12 relative overflow-hidden">
              <Quote className="absolute top-8 left-8 w-16 h-16 text-primary/20" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">{testimonials[currentTestimonial].initials}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{testimonials[currentTestimonial].industry}</div>
                    <div className="text-sm text-muted-foreground">Industry Leader</div>
                  </div>
                </div>
                <p className="text-xl leading-relaxed text-foreground mb-8">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentTestimonial ? "bg-primary w-8" : "bg-primary/30"
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="p-2 rounded-lg bg-background/50 hover:bg-background transition-colors"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="p-2 rounded-lg bg-background/50 hover:bg-background transition-colors"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work & Results Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Work & Results</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Case studies showcasing real-world solutions and measurable impact
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-medium pt-2">
                    View Case Study
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold">AI-Powered Development</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Expert in leveraging cutting-edge AI tools including <span className="font-semibold text-foreground">ChatGPT</span>, <span className="font-semibold text-foreground">GitHub Copilot</span>, and other AI-powered development tools to enhance productivity, code quality, and accelerate project delivery.
            </p>
            <div className="pt-4">
              <span className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium">
                Good Debugging Skills + Efficient Developer Tools
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">Let's Build Something Amazing</h2>
            <p className="text-xl text-muted-foreground">
              Ready to discuss your next project? Get in touch and let's create scalable, high-performing solutions together.
            </p>
            <div className="pt-4 flex flex-col items-center gap-4">
              <a 
                href="mailto:jay@jaydeeplabs.com"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium text-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-5 h-5" />
                jay@jaydeeplabs.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} All rights reserved. Built with expertise and passion.</p>
        </div>
      </footer>
    </div>
  );
}
