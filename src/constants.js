// Skills Section Logo's
import angularLogo from './assets/tech_logo/angular.png'
import bootstrapLogo from './assets/tech_logo/bootstrap.png'
import cppLogo from './assets/tech_logo/cpp.png'
import cssLogo from './assets/tech_logo/css.png'
import expressjsLogo from './assets/tech_logo/express.png'
import figmaLogo from './assets/tech_logo/figma.png'
import firebaseLogo from './assets/tech_logo/firebase.png'
import gitLogo from './assets/tech_logo/git.png'
import githubLogo from './assets/tech_logo/github.png'
import gsapLogo from './assets/tech_logo/gsap.png'
import htmlLogo from './assets/tech_logo/html.png'
import javaLogo from './assets/tech_logo/java.png'
import javascriptLogo from './assets/tech_logo/javascript.png'
import materialuiLogo from './assets/tech_logo/materialui.png'
import mcLogo from './assets/tech_logo/mc.png'
import mongodbLogo from './assets/tech_logo/mongodb.png'
import mysqlLogo from './assets/tech_logo/mysql.png'
import netlifyLogo from './assets/tech_logo/netlify.png'
import nextjsLogo from './assets/tech_logo/nextjs.png'
import nodejsLogo from './assets/tech_logo/nodejs.png'
import postgreLogo from './assets/tech_logo/postgre.png'
import postmanLogo from './assets/tech_logo/postman.png'
import reactjsLogo from './assets/tech_logo/reactjs.png'
import reduxLogo from './assets/tech_logo/redux.png'
import sassLogo from './assets/tech_logo/sass.png'
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png'
import typescriptLogo from './assets/tech_logo/typescript.png'
import vercelLogo from './assets/tech_logo/vercel.png'
import vscodeLogo from './assets/tech_logo/vscode.png'
import claudeLogo from './assets/tech_logo/claude.svg'
import geminiLogo from './assets/tech_logo/gemini.svg'
import copilotLogo from './assets/tech_logo/copilot.svg'
import awsCertLogo from './assets/certification_logo/aws.svg'
import microsoftCertLogo from './assets/certification_logo/microsoft.svg'
import githubCertLogo from './assets/certification_logo/github.svg'
import awsSaaPreview from './assets/certificates/aws-solutions-architect.jpg'
import awsCpPreview from './assets/certificates/aws-cloud-practitioner.jpg'
import copilotL3Preview from './assets/certificates/copilot-l3.jpg'
import copilotL1Preview from './assets/certificates/copilot-l1.jpg'
import azureOpenAiSalesPreview from './assets/certificates/azure-openai-sales.jpg'
import azureOpenAiBusinessPreview from './assets/certificates/azure-openai-business.jpg'
import azureAiFundamentalsPreview from './assets/certificates/azure-ai-fundamentals.jpg'
import chatgptLogo from './assets/tech_logo/chatgpt.svg'
import metaLogo from './assets/tech_logo/meta.svg'
import groqLogo from './assets/tech_logo/groq.svg'
import ollamaLogo from './assets/tech_logo/ollama.svg'
import huggingfaceLogo from './assets/tech_logo/huggingface.svg'
import mistralLogo from './assets/tech_logo/mistral.svg'
import perplexityLogo from './assets/tech_logo/perplexity.svg'

// Experience Section Logo's
import indegeneLogo from './assets/company_logo/indegene_Logo.png'
import wiproLogo from './assets/company_logo/wipro_logo.png'
import oatiLogo from './assets/company_logo/oati_logo.jpeg'

// Education Section Logo's
import jmietiLogo from './assets/education_logo/jmieti_logo.jpeg'
import mlnLogo from './assets/education_logo/mlnLogo.png'
import avmLogo from './assets/education_logo/avmLogo.png'

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'AI & LLMs',
    skills: [
      { name: 'GitHub Copilot', logo: copilotLogo },
      { name: 'ChatGPT', logo: chatgptLogo },
      { name: 'Claude', logo: claudeLogo },
      { name: 'Gemini', logo: geminiLogo },
      { name: 'Meta Llama', logo: metaLogo },
      { name: 'Groq', logo: groqLogo },
      { name: 'Mistral', logo: mistralLogo },
      { name: 'Perplexity', logo: perplexityLogo },
      { name: 'Hugging Face', logo: huggingfaceLogo },
      { name: 'Ollama', logo: ollamaLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
]

export const certifications = [
  {
    id: 0,
    img: awsCertLogo,
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Issued Aug 2025',
    preview: awsSaaPreview,
    link: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/ce0e9ed33e9d42b2a15ddbdcd1ad1a69',
  },
  {
    id: 1,
    img: awsCertLogo,
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Issued May 2025',
    preview: awsCpPreview,
    link: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/b8c62743bff04a88ac9e52d10a23e7d5',
  },
  {
    id: 2,
    img: githubCertLogo,
    title: 'GitHub Administration',
    issuer: 'GitHub',
    date: 'Issued Mar 2025',
    link: 'https://www.credly.com/badges/977bd2ad-bb55-4895-863d-6e1458e466bc/public_url',
  },
  {
    id: 3,
    img: githubCertLogo,
    title: 'GitHub Foundations',
    issuer: 'GitHub',
    date: 'Issued Dec 2024',
    link: 'https://www.credly.com/badges/c8e93206-1611-4aea-a0af-3c370fddcae4',
  },
  {
    id: 4,
    img: wiproLogo,
    title: 'GitHub Copilot - L3',
    issuer: 'Wipro',
    date: 'Issued Mar 2025',
    preview: copilotL3Preview,
    link: 'https://cert.diceid.com/cid/gYWCjQpjhq',
  },
  {
    id: 5,
    img: wiproLogo,
    title: 'GitHub Copilot - L1',
    issuer: 'Wipro',
    date: 'Issued Nov 2024',
    preview: copilotL1Preview,
    link: 'https://cert.diceid.com/cid/u8HfhjLR2T',
  },
  {
    id: 6,
    img: wiproLogo,
    title: 'Azure OpenAI for Sales - L1',
    issuer: 'Wipro',
    date: 'Issued Sep 2024',
    preview: azureOpenAiSalesPreview,
    link: 'https://cert.diceid.com/cid/QqUNRaEoPC',
  },
  {
    id: 7,
    img: wiproLogo,
    title: 'Azure OpenAI for Business - L1',
    issuer: 'Wipro',
    date: 'Issued Jan 2024',
    preview: azureOpenAiBusinessPreview,
    link: 'https://cert.diceid.com/cid/8YlW6ooisK',
  },
  {
    id: 8,
    img: wiproLogo,
    title: 'Azure AI Fundamentals - L1',
    issuer: 'Wipro',
    date: 'Issued Jul 2022',
    preview: azureAiFundamentalsPreview,
    link: 'https://cert.diceid.com/cid/Wuk9Ztn76h',
  },
  {
    id: 9,
    img: microsoftCertLogo,
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'Issued Jul 2022',
    link: 'https://learn.microsoft.com/en-us/users/abhishekkumar-9481/credentials/e4f8d995dc1f5075',
  },
]

export const experiences = [
  {
    id: 0,
    img: indegeneLogo,
    role: 'Senior Software Developer',
    company: 'Indegene Pvt. Ltd.',
    date: 'Feb 2026 - Present',
    desc: 'Leading development of full-stack enterprise solutions using React.js, Python (FastAPI), and PostgreSQL, delivering high-performance REST APIs and dynamic user interfaces.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React JS',
      'TypeScript',
      'Redux',
      'Next Js',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'REST APIs',
      'SQLAlchemy',
      'Pytest',
      'PostgreSQL',
      'MongoDb',
      'AWS',
      'Docker',
      'JIRA',
      'Bitbucket',
      'CircleCI',
      'Git',
      'GitHub',
      'GitLab',
    ],
  },
  {
    id: 1,
    img: wiproLogo,
    role: 'Software Developer',
    company: 'Wipro Technologies',
    date: 'Dec 2021 - Feb 2026',
    desc: 'Developed scalable full-stack web applications using React.js on the frontend and Java Spring Boot microservices on the backend, with Kafka for event-driven messaging. Collaborated with cross-functional teams to build responsive UIs, design RESTful APIs, and optimize application performance in an agile environment.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React JS',
      'TypeScript',
      'Redux',
      'Next Js',
      'Tailwind CSS',
      'Material UI',
      'Java',
      'Spring Boot',
      'Microservices',
      'REST APIs',
      'Kafka',
      'Hibernate',
      'Maven',
      'JUnit',
      'Node JS',
      'MongoDb',
      'PostgreSQL',
      'AWS',
      'Docker',
      'Jenkins',
      'JIRA',
      'Bitbucket',
      'Git',
      'GitHub',
      'Figma',
      'Postman',
    ],
  },
  {
    id: 2,
    img: oatiLogo,
    role: 'Associate Software Developer',
    company: 'Open Access Technology Inc.',
    date: 'Jun 2021 - Dec 2021',
    desc: 'Engineered robust full-stack web solutions using JavaScript technologies, seamlessly integrating frontend interfaces with backend services. Spearheaded the development of responsive user experiences, crafted efficient RESTful APIs, and enhanced performance through code optimization and agile collaboration with cross-functional teams.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Sencha Ext JS',
      'Asp.Net',
      'Microsoft Sql Server',
      'Git',
      'GitHub',
    ],
  },
]

export const education = [
  {
    id: 0,
    img: jmietiLogo,
    school:
      'Jai Prakash Mukand Lal Innovative Engineering & Technology Institute, Yamunanagar',
    date: 'Aug 2017 - July 2021',
    grade: '70%',
    desc: "I completed my Bachelor of Technology (B.Tech.) in Computer Science from JMIETI, Yamunanagar, Haryana. During my academic journey, I built a strong foundation in programming, Data Structures and Algorithms, Database Management Systems, and Web Development. My coursework and practical projects helped me develop problem-solving skills, understand core software engineering concepts, and gain hands-on experience in building applications.",
    degree: 'Kurukshetra University - B.Tech. in Computer Science',
  },
  {
    id: 1,
    img: mlnLogo,
    school: 'Mukand Lal National Senior Secondary School',
    date: 'Apr 2015 - March 2017',
    grade: '79%',
    desc: 'I completed my Senior Secondary Education (Class XII) from Mukand Lal National Senior Secondary School, Yamunanagar, under the Haryana Board of School Education (HBSE). I pursued the Science stream, specializing in Physics, Chemistry, and Mathematics (PCM), along with Computer Programming, which helped me build a strong foundation in analytical thinking, problem-solving, and programming fundamentals.',
    degree: 'HBSE (XII) - Senior Secondary Education',
  },
  {
    id: 2,
    img: avmLogo,
    school: 'Adarsh Vidya Mandir Senior Secondary School',
    date: 'Apr 2014 - March 2015',
    grade: '88.4%',
    desc: 'I completed my Secondary Education (Class X) from Adarsh Vidya Mandir Senior Secondary School, Yamunanagar, under the Haryana Board of School Education (HBSE). During my studies, I gained foundational knowledge in subjects such as Mathematics, Science, English, Hindi, Social Studies, and Physical Education, which helped me develop analytical thinking, problem-solving abilities, and essential academic skills.',
    degree: 'HBSE (X) - Secondary School Education',
  },
]
