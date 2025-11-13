import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Mail } from "lucide-react";
import { useEffect } from "react";

const projectsData = {
  "geo-spatial-app": {
    name: "Geo Spatial App",
    category: "Logistics & Supply Chain",
    tagline: "Real-time geo-spatial tracking with predictive analytics",
    overview: "Built a comprehensive big data-driven geo-spatial tracking platform that revolutionized real-time location analytics and predictive insights for logistics operations.",
    problem: "The client needed real-time visibility into fleet operations with predictive capabilities to optimize routes and reduce operational costs. Legacy systems couldn't handle the data volume or provide actionable insights.",
    solution: "Developed a scalable platform using AWS Kinesis for data streaming, PySpark for analytics, and Redis with Socket.IO for live tracking. Integrated MapBox for interactive visualizations and implemented auto-scaling for peak loads.",
    results: [
      "30% reduction in operational costs",
      "Real-time tracking for 10,000+ vehicles",
      "Predictive insights reduced delivery delays by 40%"
    ],
    heroImage: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Real-time Analytics Dashboard",
        description: "Interactive map-based dashboards with live vehicle tracking, route optimization suggestions, and performance metrics powered by HighCharts and MapBox.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
      },
      {
        title: "Predictive Analytics Engine",
        description: "Machine learning models built with PySpark analyze historical patterns to predict traffic, delays, and optimal routes, enabling proactive decision-making.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Grails", "Java", "ElasticSearch", "Kinesis", "NodeJS", "AWS Auto Scale", "Python", "PySpark", "Socket.IO", "JMeter", "MapBox", "AWS Lambda", "HighCharts", "Redis", "ReactJS", "CloudFront", "MongoDB"]
  },
  "file-analytics-service": {
    name: "File Analytics As a Service",
    category: "Data Analytics",
    tagline: "Scalable file metadata analytics with real-time insights",
    overview: "Developed a scalable file metadata analytics platform with ElasticSearch, AWS Auto Scaling, and RabbitMQ, processing millions of files in minutes. Features include real-time insights, automated scans, global deployment via Docker, and seamless data exports.",
    problem: "Enterprises struggled to analyze and gain insights from millions of files across distributed systems, lacking visibility into file metadata, storage patterns, and potential security risks.",
    solution: "Built a highly scalable analytics platform using ElasticSearch for search, RabbitMQ for message queuing, and AWS Auto Scaling for performance. Dockerized deployment enabled global reach with JMeter cluster testing for reliability.",
    results: [
      "Processed millions of files in minutes",
      "Real-time analytics with sub-second query response",
      "70% reduction in storage costs through insights",
      "Global deployment across 5 regions"
    ],
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Real-time File Analytics",
        description: "ElasticSearch-powered analytics providing instant insights into file metadata, access patterns, and storage optimization opportunities with interactive HighCharts visualizations.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
      },
      {
        title: "Scalable Processing Pipeline",
        description: "RabbitMQ message queue with AWS Auto Scaling automatically adjusts capacity to handle millions of file scans, ensuring consistent performance during peak loads.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Java", "Grails", "Docker", "AWS Auto Scale", "RabbitMQ", "ElasticSearch", "JMeter Cluster", "DevOps CI/CD", "HighCharts", "Bootstrap", "Amazon S3", "JavaScript"]
  },
  "job-intelligence-engine": {
    name: "Job Intelligence & Proposal Engine",
    category: "Business Automation",
    tagline: "Chrome extension with AI-powered proposal generation",
    overview: "Built a Chrome Extension integrated with a Node.js backend to streamline proposal management workflows. The system captures job data directly from search links, auto-extracts technologies from project descriptions, and generates tailored proposals enriched with relevant portfolio examples.",
    problem: "Freelancers and agencies spent hours manually creating proposals for each job posting, often missing relevant portfolio examples and struggling to tailor content effectively.",
    solution: "Created an intelligent Chrome extension that automatically captures job details, uses OpenAI to analyze requirements, matches relevant portfolio work from Airtable, and generates customized proposals with AI-assisted recommendations.",
    results: [
      "80% faster proposal creation",
      "Automated portfolio matching with 95% accuracy",
      "Increased proposal acceptance rate by 45%"
    ],
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Automated Job Data Extraction",
        description: "Captures job requirements directly from search pages and automatically extracts technologies and key requirements using NLP.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
      },
      {
        title: "AI-Powered Proposal Generation",
        description: "Uses OpenAI to generate tailored proposals that match job requirements with relevant portfolio examples and recommendations.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Chrome Extension APIs", "NodeJS", "Express", "OpenAI", "Airtable", "Webpack", "TailwindCSS", "Auth0", "REST API"]
  },
  "chatbot-fisheries": {
    name: "Next-Gen Chatbot for Fisheries",
    category: "Government & Public Sector",
    tagline: "AI-powered chatbot for regulatory queries and marine data",
    overview: "Built an AI-powered chatbot using FastAPI and Zephyr-7B to assist fisheries management with regulatory queries, marine data, and licensing support. Features document retrieval, NLP, and context-aware conversations.",
    problem: "Government fisheries department received thousands of repetitive queries about regulations, licenses, and marine data, overwhelming staff and causing long response times.",
    solution: "Developed an intelligent chatbot using FastAPI and Zephyr-7B LLM with RAG (Retrieval-Augmented Generation), integrating FAISS for document search and BM25 for relevance ranking, providing instant, accurate responses.",
    results: [
      "Reduced manual workload by 70%",
      "Instant responses to common queries (vs. 2-3 day wait)",
      "85% user satisfaction rate"
    ],
    heroImage: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Document Retrieval System",
        description: "Advanced RAG system using FAISS and BM25 to retrieve relevant information from thousands of regulatory documents with high accuracy.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=500&fit=crop"
      },
      {
        title: "Context-Aware Conversations",
        description: "Maintains conversation context across sessions using Zephyr-7B, providing natural, helpful responses to complex regulatory questions.",
        image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["FastAPI", "Pydantic", "FAISS", "BM25", "NLTK", "Zephyr-7B", "HuggingFace", "Python"]
  },
  "wazuh-customization": {
    name: "Wazuh Security Platform",
    category: "Cybersecurity",
    tagline: "Enhanced security monitoring with threat detection",
    overview: "Developed a customized Wazuh security monitoring platform with enhanced threat detection, log analysis, and compliance enforcement. Built components from source and integrated with Slack for automated notifications.",
    problem: "Organization needed comprehensive security monitoring that could detect threats in real-time, maintain compliance, and integrate with existing DevOps workflows.",
    solution: "Customized Wazuh from source, integrated Sysmon and Packetbeat for enhanced monitoring, automated user management with Slack notifications, and redesigned UI for better usability.",
    results: [
      "99.5% threat detection accuracy",
      "Automated compliance reporting saved 200+ hours/month",
      "Real-time alerts reduced incident response time by 60%"
    ],
    heroImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Advanced Threat Detection",
        description: "Custom rules engine with Sysmon and Packetbeat integration for comprehensive network and endpoint monitoring.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop"
      },
      {
        title: "Automated Compliance",
        description: "Built-in compliance frameworks (PCI-DSS, HIPAA, GDPR) with automated reporting and Slack integration for team notifications.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Wazuh", "OSSEC", "Docker", "ElasticSearch", "OpenSearch", "Kibana", "Sysmon", "Packetbeat", "Slack API", "TypeScript"]
  },
  "scraping-platform": {
    name: "Enterprise Scraping Platform",
    category: "Data Engineering",
    tagline: "Scalable data extraction with AWS services",
    overview: "Built a robust scraping platform leveraging AWS services (Amplify, Glue, Lambda, DynamoDB, S3, Fargate), Puppeteer, and BeautifulSoup for highly scalable and efficient data extraction with real-time processing.",
    problem: "Company needed to extract and process data from thousands of websites daily, requiring scalability, reliability, and compliance with data privacy regulations.",
    solution: "Architected a serverless scraping platform using AWS Lambda for orchestration, Fargate for heavy scraping tasks, DynamoDB for storage, and Glue for ETL workflows, with ReactJS frontend for management.",
    results: [
      "Processing 10M+ pages daily with 99.9% uptime",
      "50% cost reduction vs. traditional infrastructure",
      "Automated data quality checks caught 95% of issues"
    ],
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Scalable Architecture",
        description: "Serverless design with AWS Lambda and Fargate automatically scales from dozens to thousands of concurrent scraping jobs.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop"
      },
      {
        title: "Automated Workflows",
        description: "Knime jobs and AWS Glue automate data transformation pipelines, with Python and BeautifulSoup handling complex parsing.",
        image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["AWS Amplify", "AWS Glue", "AWS Lambda", "DynamoDB", "Puppeteer", "Knime", "ReactJS", "Fargate", "Python", "BeautifulSoup", "S3", "PostgreSQL"]
  },
  "social-media-platform": {
    name: "Social Media Platform",
    category: "Social Media",
    tagline: "Real-time user engagement with optimized performance",
    overview: "Built a scalable social media platform using Supabase for real-time data management, secure authentication, and optimized backend services with Edge Functions and Row-Level Security.",
    problem: "Startup needed a social platform that could scale rapidly while maintaining real-time features, data security, and 99.9% uptime on a limited budget.",
    solution: "Leveraged Supabase for real-time channels, authentication, and PostgreSQL backend with Edge Functions for optimized operations and RLS for data privacy. Deployed on Vercel for global CDN.",
    results: [
      "99.9% uptime with automated backups",
      "25% reduction in API execution time with Edge Functions",
      "Scaled to 100K+ active users in 6 months"
    ],
    heroImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Real-time Updates",
        description: "Supabase Real-Time Channels provide instant updates for posts, comments, and messages without polling or complex WebSocket setup.",
        image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=500&fit=crop"
      },
      {
        title: "Secure Architecture",
        description: "Row-Level Security (RLS) ensures users only access their own data, with automated backups and optimized queries for performance.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Supabase", "Edge Functions", "Row-Level Security", "Real-Time Channels", "PostgreSQL", "Vercel", "Video Transcoding"]
  },
  "streaming-platform": {
    name: "Streaming Platform",
    category: "Entertainment",
    tagline: "Subscriber-based streaming with live broadcasting",
    overview: "Built a scalable streaming platform with live broadcasting, video-on-demand, and automated multisite creation using Drupal 8 and AWS Serverless architecture with Lambda, Cognito, and CloudFront.",
    problem: "Media company needed a white-label streaming solution that could support multiple brands with separate billing, content libraries, and subscriber management.",
    solution: "Developed serverless architecture using AWS Lambda for backend, CloudFront for CDN, Cognito for auth, and Stripe for billing. Drupal 8 manages content with automated multisite provisioning.",
    results: [
      "Launched 15 branded streaming sites in 6 months",
      "99.95% video delivery success rate",
      "Handled 50K+ concurrent viewers with no buffering"
    ],
    heroImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Live Broadcasting",
        description: "Real-time streaming with adaptive bitrate, CDN distribution via CloudFront, and automatic video transcoding for multiple devices.",
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&h=500&fit=crop"
      },
      {
        title: "Subscription Management",
        description: "Integrated Stripe for recurring billing, AWS Cognito for authentication, and automated subscription lifecycle management.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Drupal 8", "AWS Lambda", "AWS Cognito", "DynamoDB", "CloudFront", "API Gateway", "Video Transcoding", "Stripe", "ReactJS"]
  },
  "product-data-management": {
    name: "360° Product Data Management",
    category: "E-commerce",
    tagline: "Serverless multi-store product synchronization",
    overview: "Built a fully serverless product data management system that syncs products from multiple online stores (Shopify, Amazon, etc.) to a central database with real-time updates and bi-directional sync.",
    problem: "Multi-channel retailer struggled with product data inconsistencies across Shopify, Amazon, and other platforms, leading to overselling and customer dissatisfaction.",
    solution: "Developed serverless system using AWS Lambda for sync operations, DynamoDB for central storage, ElasticSearch for search, with Angular UI and automated barcode generation.",
    results: [
      "Eliminated data discrepancies across 5 sales channels",
      "Real-time sync reduced inventory errors by 95%",
      "Automated barcode generation saved 20 hours/week"
    ],
    heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Multi-Store Sync",
        description: "Bi-directional synchronization with Shopify, Amazon, and other platforms using their APIs with conflict resolution and audit trails.",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop"
      },
      {
        title: "Variant Management",
        description: "Sophisticated variant management with automated barcode generation, SKU mapping, and role-based access control via AWS Cognito.",
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["AWS Lambda", "AWS Serverless", "AWS Cognito", "Shopify API", "S3", "Java", "NodeJS", "Python", "DynamoDB", "Angular", "Material UI", "ElasticSearch"]
  },
  "tableau-dashboards": {
    name: "Tableau Analytics Suite",
    category: "Business Intelligence",
    tagline: "Custom dashboards for enterprise decision-making",
    overview: "Developed Tableau dashboards using custom Salesforce objects, featuring 30+ key metrics for sales, marketing, and operations with real-time insights and executive reporting.",
    problem: "Enterprise struggled with data silos across departments, making it difficult for leadership to get unified view of business performance and make data-driven decisions.",
    solution: "Created integrated Tableau dashboards connected to Salesforce, featuring 30+ KPIs, margin analysis, pipeline forecasting, and automated reporting with JasperReports for distribution.",
    results: [
      "Unified view of 30+ KPIs across departments",
      "Executive decision-making speed increased 3x",
      "Identified $2M+ in cost optimization opportunities"
    ],
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop",
    features: [
      {
        title: "Real-time Analytics",
        description: "Live dashboards connected to Salesforce providing up-to-the-minute insights on sales pipeline, marketing ROI, and operational efficiency.",
        image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&h=500&fit=crop"
      },
      {
        title: "Executive Reporting",
        description: "Automated JasperReports generation for monthly board meetings with customizable views for different stakeholder needs.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
      }
    ],
    technologies: ["Tableau", "Salesforce", "JasperReports", "Data Visualization", "Power BI", "SQL", "Data Analytics"]
  }
};

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectId ? projectsData[projectId as keyof typeof projectsData] : null;

  // Scroll to top when component mounts or projectId changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/" className="text-primary hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      </header>

      <div className="relative h-96 overflow-hidden">
        <img
          src={project.heroImage}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container mx-auto px-4 py-12">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
              {project.category}
            </span>
            <h1 className="text-5xl font-bold mt-4 mb-2">{project.name}</h1>
            <p className="text-xl text-muted-foreground">{project.tagline}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-16">
          <section className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h3 className="font-bold text-lg">Problem</h3>
                <p className="text-muted-foreground">{project.problem}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-lg">Solution</h3>
                <p className="text-muted-foreground">{project.solution}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-lg">Results</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {project.results.map((result, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-3xl font-bold">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {project.features.map((feature, index) => (
                <div key={index} className="space-y-4">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Technologies Used</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Interested in similar solutions?</h3>
          <a 
            href="mailto:jay@jaydeeplabs.com" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Get In Touch - jay@jaydeeplabs.com
          </a>
        </div>
      </div>
    </div>
  );
}
