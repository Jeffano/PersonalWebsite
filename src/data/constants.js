import CheerWebsiteImage from "../images/CheerWebsite.png";
import ChatroomImage from "../images/Chatroom.png";
import PigeonPlexImage from "../images/PigeonPlex.jpg";
import CalculatorImage from "../images/Calculator.png";
import Connect4 from "../images/Connect4.jpg";
import Watercooler from "../images/TheWatercooler.jpg";
import PythonSnake from "../images/PythonSnake.jpg";
import iFinance from "../images/iFinance.png";
import MoneyTranslate from "../images/MoneyTranslate.png";
import SalesForecasting from "../images/SalesForecasting.png";
import SortingMethod from "../images/SortingMethod.png";
import TennisDB from "../images/TennisDB.png";
import BattleGame from "../images/BattleGame.png";
import CustomerChurn from "../images/CustomerChurn.jpg";
import AITextGenerator from "../images/AITextGenerator.jpg";
import ModelCar from "../images/ModelCar.png";
import RecipeGenerator from "../images/RecipeGenerator.jpg";
import DHTTable from "../images/DHTTable.jpg";
import MicrocontrollerGame from "../images/MicrocontrollerGame.jpg";
import RecommendationSystem from "../images/RecommendationSystem.jpg";
import SingletonController from "../images/SingletonController.jpg";
import Superhero from "../images/Superhero.png";
import GeneScope from "../images/GeneScope.png";
import LaneDetection from "../images/LaneDetection.png";
import TurboFan from "../images/TurboFan.png";
import TenantWise from "../images/TenantWise.png";
import WesternLogo from "../images/Western.png";
import FXLogo from "../images/FX.png";
import IBLogo from "../images/IB.png";
import WesternAILogo from "../images/WesternAI.png";
import BuckmasterLogo from "../images/BuckmasterInstitute.png";
import AstroStemLogo from "../images/AstroStemLabs.png";
import SpiritOfMathLogo from "../images/SpiritOfMath.jpg";

/**
{
    id: ,
    title: "",
    date: "",
    description: "",
    image: "",
    tags: [
      "",
    ],
    category: "",
    github: "",
    webapp: "",
  },

  Categories: web-app, ml, python, java;
 */

export const Bio = {
  name: "Jeffano John",
  roles: [
    "AI Engineer",
    "Software Engineer",
    "Data Engineer",
    "Full Stack Engineer",
  ],
  description:
    "I am a Software and AI Engineer who builds reliable, scalable systems where data, cloud, and AI come together. My work spans AI agents and intelligent applications, data platform engineering, backend and full stack development, and CI/CD automation. I enjoy taking complex, manual processes and turning them into clean, production ready solutions that make people's work faster and easier. I am always learning, and I care about building software that is thoughtfully designed, dependable, and genuinely useful.",
  github: "https://github.com/Jeffano",
  resume:
    "",
  linkedin: "https://www.linkedin.com/in/jeffanojohn/",
};

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const ICONIFY = "https://api.iconify.design";
const SIMPLE = "https://cdn.simpleicons.org";
const ACCENT = "%23304B8E";

export const skills = [
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Anthropic Claude", image: `${ICONIFY}/logos/claude-icon.svg` },
      { name: "RAG", image: `${ICONIFY}/mdi/file-search-outline.svg?color=${ACCENT}` },
      { name: "Vector Search", image: `${ICONIFY}/mdi/vector-polyline.svg?color=${ACCENT}` },
      { name: "Model Context Protocol (MCP)", image: `${SIMPLE}/modelcontextprotocol/304B8E` },
      { name: "LLM Evaluation", image: `${ICONIFY}/mdi/clipboard-check-outline.svg?color=${ACCENT}` },
      { name: "Amazon Bedrock", image: `${ICONIFY}/logos/aws-bedrock.svg` },
      { name: "Hugging Face", image: `${DEVICON}/huggingface/huggingface-original.svg` },
      { name: "TensorFlow", image: `${DEVICON}/tensorflow/tensorflow-original.svg` },
      { name: "Scikit Learn", image: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
      { name: "Jupyter", image: `${DEVICON}/jupyter/jupyter-original.svg` },
    ],
  },
  {
    title: "Data Engineering",
    skills: [
      { name: "Databricks", image: `${ICONIFY}/logos/databricks.svg` },
      { name: "Apache Spark", image: `${DEVICON}/apachespark/apachespark-original.svg` },
      { name: "Delta Lake", image: "https://avatars.githubusercontent.com/u/28974706?s=200&v=4" },
      { name: "Google Cloud Platform", image: `${DEVICON}/googlecloud/googlecloud-original.svg` },
      { name: "Unity Catalog", image: `${ICONIFY}/mdi/database-search.svg?color=${ACCENT}` },
      { name: "ETL / ELT", image: `${ICONIFY}/mdi/database-arrow-right.svg?color=${ACCENT}` },
      { name: "CDC", image: `${ICONIFY}/mdi/database-sync.svg?color=${ACCENT}` },
      { name: "SQL", image: `${DEVICON}/postgresql/postgresql-original.svg` },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Python", image: `${DEVICON}/python/python-original.svg` },
      { name: "FastAPI", image: `${DEVICON}/fastapi/fastapi-original.svg` },
      { name: "Node.js", image: `${DEVICON}/nodejs/nodejs-original-wordmark.svg` },
      { name: "Express.js", image: `${DEVICON}/express/express-original-wordmark.svg` },
      { name: "Django", image: `${DEVICON}/django/django-plain.svg` },
      { name: "Flask", image: `${DEVICON}/flask/flask-original.svg` },
      { name: "PostgreSQL (pgvector)", image: `${DEVICON}/postgresql/postgresql-original-wordmark.svg` },
      { name: "MySQL", image: `${DEVICON}/mysql/mysql-original-wordmark.svg` },
      { name: "MongoDB", image: `${DEVICON}/mongodb/mongodb-original-wordmark.svg` },
      { name: "GraphQL", image: `${DEVICON}/graphql/graphql-plain.svg` },
    ],
  },

  {
    title: "Frontend",
    skills: [
      { name: "React", image: `${DEVICON}/react/react-original.svg` },
      { name: "Next.js", image: `${DEVICON}/nextjs/nextjs-original.svg` },
      { name: "TypeScript", image: `${DEVICON}/typescript/typescript-original.svg` },
      { name: "Angular", image: `${DEVICON}/angular/angular-original.svg` },
      { name: "HTML", image: `${DEVICON}/html5/html5-original.svg` },
      { name: "CSS", image: `${DEVICON}/css3/css3-original.svg` },
      { name: "JavaScript", image: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "Bootstrap", image: `${DEVICON}/bootstrap/bootstrap-original.svg` },
    ],
  },

  

  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", image: `${ICONIFY}/logos/aws.svg` },
      { name: "Google Cloud Run", image: `${ICONIFY}/logos/google-cloud-run.svg` },
      { name: "Docker", image: `${DEVICON}/docker/docker-original-wordmark.svg` },
      { name: "GitHub Actions", image: `${DEVICON}/githubactions/githubactions-original.svg` },
      { name: "Vercel", image: `${SIMPLE}/vercel/304B8E` },
      { name: "Nginx", image: `${DEVICON}/nginx/nginx-original.svg` },
      { name: "AWS Lambda", image: `${ICONIFY}/logos/aws-lambda.svg` },
      { name: "AWS DynamoDB", image: `${ICONIFY}/logos/aws-dynamodb.svg` },
      { name: "CI/CD", image: `${ICONIFY}/mdi/infinity.svg?color=${ACCENT}` },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", image: `${DEVICON}/git/git-original.svg` },
      { name: "GitHub", image: `${SIMPLE}/github/304B8E` },
      { name: "pytest", image: `${DEVICON}/pytest/pytest-original.svg` },
      { name: "VS Code", image: `${DEVICON}/vscode/vscode-original.svg` },
      { name: "Postman", image: `${DEVICON}/postman/postman-original.svg` },
      { name: "Figma", image: `${DEVICON}/figma/figma-original.svg` },
    ],
  },
];

export const experiences = [
  {
    id: 8,
    img: "https://media.licdn.com/dms/image/v2/D560BAQH3esOSJaYbNA/company-logo_200_200/company-logo_200_200/0/1736539743371/kdata_ai_logo?e=2147483647&v=beta&t=RwD68H0QySMPDLsjnNf0udwTjrumrigI-I4X0QrcSAw",
    role: "Data Engineer",
    company: "KData AI",
    date: "June 2025 - Present",
    desc: "Built a suite of 6 Claude-powered LLM agents on Databricks Genie that generate complete production pipelines (DDLs, SCD1/SCD2 MERGE notebooks, historical and CDC loads, views, and test suites) from Excel source-to-target specifications. The agents verify each spec against live Unity Catalog metadata, pause for human approval before writing any code, and validate their own output; they are now used across the team, cutting pipeline build time from 8+ hours to under 15 minutes. Deployed 70+ ingestion pipelines migrating CN Rail's Netezza and DB2 systems into a Databricks and GCP lakehouse across 47 tables, 10 source systems, and 4 environments, using Spark Structured Streaming, Auto Loader, and Delta Lake MERGE on tables up to 70B rows. Led deployment and validation of 160+ Databricks Delta tables and Informatica mappings through end-to-end CI/CD pipelines in Azure DevOps, standardizing Auto Loader configuration, tokenized paths, Delta table properties, and checkpointing to reduce deployment errors by 40%. Migrated safety data from SQL Server into Postgres and Databricks, authoring all source SQL and 9 Informatica mappings that consolidate 10+ legacy tables into 5 normalized targets (7.7M+ records) through production release. Cut Netezza extract time by about 45% through JDBC partition tuning, and partnered with Data Governance and Platform teams on table and column-level metadata to ensure full lineage, catalog compliance, and audit readiness.",
    skills: [
      "Databricks",
      "LLM Agents",
      "Anthropic Claude",
      "Databricks Genie",
      "Apache Spark (Structured Streaming)",
      "Auto Loader",
      "Delta Lake",
      "Unity Catalog",
      "Azure DevOps",
      "GCP",
      "Informatica IICS",
      "SQL",
      "PostgreSQL",
      "SQL Server",
      "Python",
      "CI/CD",
      "CDC",
    ],
  },
  {
    id: 7,
    img: WesternLogo,
    role: "Software Engineer",
    company: "Western University",
    date: "May 2025 - August 2025",
    desc: "Led frontend development of a multi-project Admin Dashboard and AI Chat Interface using React, Vite, and TypeScript, implementing hierarchical RBAC, ReAct agent support, real-time SSE streaming with request cancellation, RAG document ingestion, and multi-source data integrations. Centralized access control and automated user provisioning, reducing manual administrative effort by about 50% and cutting onboarding time from 1 day to under 4 hours. Accelerated research workflows by about 60% by unifying chat, literature retrieval, and document processing into a single platform. Improved reliability and scalability through JWT-based authentication, input validation, lazy loading, and a modular typed API architecture, boosting performance by about 40% and reducing defects by about 20%.",
    skills: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "AI Agents (ReAct)",
      "RAG",
      "RESTful API Integration",
      "Server-Sent Events (SSE)",
      "JWT Authentication",
      "MySQL",
      "PostgreSQL",
    ],
    doc: "",
  },
  {
    id: 6,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjKsL4RPjRVn1G6ii2l-mA6LG_vnNBG52KbQ&s",
    role: "Software Developer",
    company: "OGES INFOTECH",
    date: "May 2024 - August 2024",
    desc: "Modernized the development pipeline by building Jenkins-based CI/CD workflows for a 50+ microservice Spring Boot system, with automated unit, integration, and static analysis checks on every push, reducing integration issues by 45% and shortening release cycles by 30%. Led a security audit of the authentication system, identifying MD5 hashing vulnerabilities through controlled Hashcat testing and migrating to bcrypt with 12+ salt rounds, reducing brute-force risk exposure by 80%. Enhanced a financial analytics dashboard with Java-based visualizations of live stock risk data, modeled loan workflows using UML state diagrams, and researched ML-based credit scoring approaches, improving data clarity for stakeholders by 60% and laying the foundation for an AI-driven credit risk prototype.",
    skills: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Object Oriented Programming (OOP)",
      "REST APIs",
      "Machine Learning",
      "UML",
      "Jenkins",
      "CI/CD",
    ],
    doc: "",
  },
  {
    id: 5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjKsL4RPjRVn1G6ii2l-mA6LG_vnNBG52KbQ&s",
    role: "Software Developer",
    company: "OGES INFOTECH",
    date: "May 2023 - August 2023",
    desc: "Enhanced a Point of Sale system supporting credit, debit, and gift card transactions, event ticketing, and online parking payments. Built a staged Java and MongoDB pipeline to automate merchant settlement, processing CSV transaction files through state-machine ingestion stages to reduce manual reconciliation errors. Led merchant settlement processes by generating customized settlement files and designing a reliable communication framework for transmitting files to acquiring institutions with real-time status tracking. Improved transaction reconciliation workflows by updating database states based on acquiring institution feedback, achieving a 30% increase in processing efficiency and a 20% reduction in settlement time.",
    skills: [
      "Java",
      "MongoDB",
      "Postman API",
      "OAuth",
      "Spring Security",
      "REST APIs",
      "Object-Oriented Programming (OOP)",
      "Spring Boot",
    ],
    doc: "",
  },
  {
    id: 4,
    img: WesternAILogo,
    role: "Lead Software Developer",
    company: "Western AI",
    date: "September 2022 - April 2023",
    desc: "Led a team of 5 developers to build a machine learning sales forecasting model using TensorFlow, Scikit-learn, and XGBoost, achieving predictions within a 5% margin of error. Directed data preprocessing and feature engineering workflows while coordinating collaborative model experimentation and validation using MAE, MSE, and R2 metrics. Established structured development practices and knowledge sharing across the team, delivering a reliable, production-ready forecasting solution.",
    skills: [
      "Java",
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "REST APIs",
      "Artificial Intelligence",
      "Project Management",
      "NumPy",
      "Problem Solving",
    ],
    doc: "",
  },
  {
    id: 3,
    img: BuckmasterLogo,
    role: "Software Developer",
    company: "The Buckmaster Institute Inc",
    date: "May 2022 - September 2022",
    desc: "Refactored and productionized Python scripts for transcribing audio recordings into musical notation, improving runtime efficiency by 95%. Generated frequency-based audio samples using pyAudioAnalysis and analyzed waveform accuracy with an 87% precision rate. Conducted CSV-based data analysis using SciPy, NumPy, StatsModels, and Matplotlib, contributing over 20 database entries. Produced weekly technical education videos that increased average viewership by 72%.",
    skills: [
      "Python",
      "NumPy",
      "Algorithms",
      "SciPy",
      "Plac",
      "StatsModels",
      "Matplotlib",
      "pyAudioAnalysis",
    ],
    doc: "",
  },
  {
    id: 2,
    img: AstroStemLogo,
    role: "Mathematics Teacher",
    company: "Astro STEM Labs",
    date: "July 2020 - August 2021",
    desc: "Provided interactive one-on-one mathematics tutoring, helping students build stronger learning and study techniques while strengthening communication and active listening skills.",
    skills: ["Mathematics", "Problem Solving", "Communication"],
    doc: "",
  },
  {
    id: 1,
    img: SpiritOfMathLogo,
    role: "Teacher Assistant",
    company: "Spirit of Math Schools",
    date: "February 2018 - June 2021",
    desc: "Elevated student performance by providing personalized instruction to over 20 students, expanding their knowledge and addressing individual concerns. Implemented engaging activities that improved learning outcomes and encouraged positive, safe conduct in both online and in-person settings. Supported educators through effective student record management and tailored lesson planning, reducing their workload by 40%. Delivered instruction using presentations, hands-on demonstrations, and other educational tools in both virtual and physical classrooms.",
    skills: [
      "Leadership",
      "Mathematics",
      "Teaching",
      "Problem Solving",
      "People Management",
    ],
  },
];

export const education = [
  {
    id: 2,
    img: WesternLogo,
    school: "Western University",
    date: "September 2021 - April 2025",
    grade: "82%",
    desc: "Bachelor of Engineering Science in Software Engineering. Coursework included Data Structures and Algorithms, Operating Systems, Database Systems, Computer Networks, and Object-Oriented Design. Actively involved in Western AI and the Western Founders Network, contributing to collaborative technical projects and interdisciplinary initiatives.",
    degree: "Bachelor of Engineering Science, Software Engineering",
  },
  {
    id: 1,
    img: FXLogo,
    school: "St. Francis Xavier Secondary School",
    date: "September 2017 - June 2021",
    grade: "97%",
    desc: "Ontario Secondary School Diploma. Served as President of the Engineering Club and participated in the Specialist High Skills Major (SHSM) program in Transportation, focusing on applied engineering and technical leadership.",
    degree: "Ontario Secondary School Diploma (OSSD)",
  },
  {
    id: 0,
    img: IBLogo,
    school: "St. Francis Xavier Secondary School, IB Program",
    date: "September 2019 - June 2021",
    grade: "97%",
    desc: "Completed the International Baccalaureate Diploma with Higher Level courses in Mathematics, Physics, and Economics, and Standard Level courses in Chemistry, English, and French.",
    degree: "International Baccalaureate (IB) Diploma",
  },
];

export const projects = [
  {
    id: 26,
    title: "TenantWise",
    date: "December 2026",
    description:
      "Built and deployed a public RAG assistant for Ontario tenancy law that answers renter questions in plain language, with every claim cited to the Residential Tenancies Act, its regulation, or official Landlord and Tenant Board guides. Combined pgvector semantic search with Postgres full text search through Reciprocal Rank Fusion, routed questions between Claude Haiku and Sonnet, and added PII redaction, an off topic guardrail, and a deterministic citation validator. Built an evaluation harness with a 60 question golden set and an LLM judge calibrated against human labels at 85% agreement, reaching a 0.92 retrieval hit rate and 100% faithfulness at about $0.0025 per answer. Shipped on Google Cloud Run and Vercel through GitHub Actions with Workload Identity Federation, eval gates in CI, and hard spend caps, plus an MCP server so Claude Desktop can search the same corpus.",
    image: TenantWise,
    tags: [
      "Python",
      "FastAPI",
      "RAG",
      "Anthropic Claude",
      "pgvector",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "MCP",
      "Google Cloud Run",
      "GitHub Actions",
      "LLM Evaluation",
    ],
    category: "ai",
    github: "https://github.com/Jeffano/tenantwise",
    webapp: "https://tenantwise-iota.vercel.app",
  },
  {
    id: 25,
    title: "Predicting Lane Boundaries",
    date: "March 2025",
    description:
      "Developed a lane detection system for autonomous vehicles by combining traditional computer vision with deep learning. Implemented Canny and Sobel edge detection, Hough Transform, and a custom VGG16 UNet segmentation model trained on the TuSimple dataset. Achieved 97.72% validation accuracy through preprocessing steps including grayscale conversion, ROI masking, and brightness normalization, with clear next steps identified for robustness in low visibility conditions.",
    image: LaneDetection,
    tags: [
      "Python",
      "OpenCV",
      "TensorFlow",
      "Keras",
      "VGG16",
      "UNet",
      "Computer Vision",
      "Hough Transform",
      "Image Segmentation",
    ],
    category: "ml",
    github: "https://github.com/Jeffano/Predicting-Lane-Boundaries",
    webapp: "",
  },
  {
    id: 24,
    title: "GeneScope",
    date: "September 2024 - April 2025",
    description:
      "Designed and developed a full stack genomic analysis platform with AI assisted interpretation and real time visualization. Built with React.js, Node.js and Express, MongoDB, and AWS services including Amplify, Cognito, and S3. Implemented a secure file processing pipeline for uploads, tracking, and retrieval, and custom REST APIs that deliver AI generated genetic insights. Integrated GPT 2 and LLaMA models to produce accessible explanations for both technical and non technical users, doubling analysis speed for laboratory workflows.",
    image: GeneScope,
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS Amplify",
      "AWS Cognito",
      "AWS S3",
      "REST API",
      "GPT-2",
      "LLaMA",
      "AI",
    ],
    category: "web-app",
    github: "https://github.com/Jeffano/GeneScope",
    webapp: "https://youtu.be/mODFWydZKWs",
  },
  {
    id: 23,
    title: "Remaining Useful Life Prediction",
    date: "October 2024",
    description:
      "Built a predictive maintenance system to estimate remaining useful life of jet engines using the NASA C MAPSS dataset. Modeled time series sensor data using Linear Regression, Random Forest, SVR with PCA, and LSTM, with LSTM and SVR performing best on capturing temporal degradation patterns. Focused on preprocessing, feature selection, and dimensionality reduction to improve signal quality and reduce noise, turning raw sensor streams into actionable maintenance insights.",
    image: TurboFan,
    tags: [
      "Python",
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "LSTM",
      "SVR",
      "Random Forest",
      "PCA",
      "Predictive Maintenance",
      "Time Series Analysis",
      "NASA C-MAPSS",
    ],
    category: "ml",
    github: "https://github.com/Jeffano/Remaining-Useful-Life-Prediction",
    webapp: "https://youtu.be/DRU52p_B_oE",
  },
  {
    id: 22,
    title: "AI Recipe Generator",
    date: "August 2024",
    description:
      "Developed a serverless web application for AI powered recipe generation using React and AWS Amplify. Integrated Amazon Bedrock with Claude 3 Sonnet to generate recipes from user provided ingredients. Implemented authentication with Amazon Cognito and a GraphQL API backed by DynamoDB to support a smooth end to end user experience.",
    image: RecipeGenerator,
    tags: [
      "React",
      "AWS Amplify",
      "AWS Lambda",
      "Amazon Bedrock",
      "Claude 3 Sonnet",
      "GraphQL",
      "Amazon DynamoDB",
      "Amazon Cognito",
    ],
    category: "web-app",
    github: "https://github.com/Jeffano/ai-recipe-generator",
    webapp: "https://youtu.be/5K6dWU0f4bo",
  },
  {
    id: 21,
    title: "AI Text Generation GPT-2",
    date: "May 2024 - August 2024",
    description:
      "Built an AI powered text generation tool using Hugging Face Transformers and GPT 2. Implemented prompt driven generation workflows and evaluation experiments to produce coherent, context aware outputs, demonstrating practical NLP applications for automated content creation.",
    image: AITextGenerator,
    tags: [
      "Python",
      "NLP",
      "GPT-2",
      "Hugging Face Transformers",
      "Text Generation",
      "Language Models",
    ],
    category: "ml",
    github: "https://github.com/Jeffano/AI-Text-Generation-GPT-2",
    webapp: "",
  },
  {
    id: 20,
    title: "Customer Churn Prediction",
    date: "May 2024 - August 2024",
    description:
      "Developed a churn prediction model to identify customers at risk of leaving based on historical usage and account features. Trained and evaluated classification approaches including logistic regression, emphasizing feature engineering, model interpretability, and clear performance reporting for retention focused decision making.",
    image: CustomerChurn,
    tags: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Machine Learning",
      "Logistic Regression",
      "Data Visualization",
      "Predictive Analytics",
    ],
    category: "ml",
    github: "https://github.com/Jeffano/Customer-Churn-Prediction",
    webapp: "",
  },
  {
    id: 19,
    title: "Model Car Management System",
    date: "May 2024 - August 2024",
    description:
      "Built a full stack CRUD web application for managing a collection of model cars. Developed a React frontend, Node.js and Express backend, and MongoDB data layer with secure authentication. Implemented create, update, delete, and search workflows with clean data validation and user friendly views for browsing detailed inventory records.",
    image: ModelCar,
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Firebase"],
    category: "web-app",
    github: "https://github.com/Jeffano/CarManagementApp",
    webapp: "",
  },
  {
    id: 18,
    title: "Microcontroller LED Game",
    date: "March 2024",
    description:
      "Built an embedded LED sequence game in C featuring timed pattern changes and interactive button controls. Implemented state based sequencing logic with dynamic delays and user driven behavior changes, emphasizing deterministic timing and responsive input handling.",
    image: MicrocontrollerGame,
    tags: ["C", "Embedded Systems", "GPIO", "Timing", "State Machines"],
    category: "embedded",
    github: "https://github.com/Jeffano/Microcontroller-LED-Game",
    webapp: "",
  },
  {
    id: 17,
    title: "Singleton Controller for Networking",
    date: "March 2024",
    description:
      "Implemented a singleton module for managing sequence numbers and timestamps in a networked application. Added safe increment logic and periodic timestamp updates with 32 bit rollover constraints to support consistent packet ordering and timing metadata across sessions.",
    image: SingletonController,
    tags: ["JavaScript", "Networking", "Design Patterns"],
    category: "systems",
    github: "https://github.com/Jeffano/Singleton-Controller-for-Networking",
    webapp: "",
  },
  {
    id: 16,
    title: "DHT Table Management System",
    date: "February 2024",
    description:
      "Implemented core utilities for managing a Distributed Hash Table including packet creation, prefix length computation, bucket maintenance, and peer metadata updates. Focused on correctness of routing table behaviors and peer management logic for decentralized networking.",
    image: DHTTable,
    tags: ["JavaScript", "Distributed Systems", "Networking", "DHT"],
    category: "systems",
    github: "https://github.com/Jeffano/DHT-Table-Management-System",
    webapp: "",
  },
  {
    id: 15,
    title: "Cheer Website",
    date: "January 2024 - April 2024",
    description:
      "Developed an accessible full stack website for Ongoing Living and Learning Inc. to support adults with disabilities, families, and caregivers. Delivered responsive pages, clear information architecture, and community focused content to improve resource discoverability and communication.",
    image: CheerWebsiteImage,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    category: "web-app",
    github: "https://github.com/Jeffano/CHEER-Fullstack-Website",
    webapp: "https://youtu.be/Aiu-fwW3Rbw",
  },
  {
    id: 14,
    title: "Calculator App",
    date: "January 2024 - April 2024",
    description:
      "Built a UI and usability focused calculator suite featuring an INFIX calculator, an RPN calculator, and an order of operations calculator with parentheses support. Evaluated interaction models and usability tradeoffs across novice and advanced user workflows.",
    image: CalculatorImage,
    tags: ["UI/UX", "HCI", "INFIX", "RPN", "Usability Testing"],
    category: "web-app",
    github: "https://github.com/Jeffano/CalculatorApp",
    webapp: "",
  },
  {
    id: 13,
    title: "Chatroom App",
    date: "January 2024 - April 2024",
    description:
      "Built a real time chatroom application using a C++ multi threaded server and a Python client. Implemented socket based messaging, per client connection handling, and semaphore controlled synchronization to ensure stable concurrent communication and graceful shutdown behavior.",
    image: ChatroomImage,
    tags: ["C++", "Python", "Sockets", "Multithreading", "Semaphores"],
    category: "systems",
    github: "https://github.com/Jeffano/ChatroomApp",
    webapp: "",
  },
  {
    id: 12,
    title: "PigeonPlex - Movie DB",
    date: "September 2023 - December 2023",
    description:
      "Developed a full stack movie theater platform enabling ticket purchases, refunds, and movie browsing across showtimes. Built responsive interfaces in React and implemented backend workflows with Django and MySQL, including Firebase authentication and agile team delivery practices.",
    image: PigeonPlexImage,
    tags: ["React.js", "Django", "MySQL", "Python", "Firebase", "JavaScript"],
    category: "web-app",
    github: "https://github.com/Jeffano/Movie-Database-System",
    webapp: "",
  },
  {
    id: 11,
    title: "Superhero Management System",
    date: "December 2023",
    description:
      "Built a full stack superhero catalog application with a Node.js and Express REST API and MongoDB storage. Delivered a lightweight frontend using HTML, CSS, and JavaScript with asynchronous operations, input sanitization, and workflows for creating and managing favorite hero lists.",
    image: Superhero,
    tags: ["Node.js", "Express.js", "MongoDB", "REST API", "JavaScript", "HTML", "CSS"],
    category: "web-app",
    github: "https://github.com/Jeffano/Superhero-Management-System",
    webapp: "",
  },
  {
    id: 10,
    title: "Grocery and Retail Recommendation System",
    date: "December 2023",
    description:
      "Built a recommendation system that suggests retail items based on grocery purchase history. Used KNN to identify top user preference categories and generated item recommendations from retail datasets, focusing on feature engineering and evaluation of recommendation quality.",
    image: RecommendationSystem,
    tags: ["Python", "Machine Learning", "Recommendation System", "KNN", "Data Processing"],
    category: "ml",
    github: "https://github.com/Jeffano/Grocery-and-Retail-Recommendation-System",
    webapp: "https://youtu.be/Q1V0lZJBVak",
  },
  {
    id: 9,
    title: "The Battle of The Marauders",
    date: "January 2023 - April 2023",
    description:
      "Developed a 16 bit RPG game using Python and Pygame featuring 2D platforming, turn based combat, and character upgrades. Built core gameplay systems including movement, combat loops, progression, and level navigation with a focus on interactive user experience.",
    image: BattleGame,
    tags: ["Python", "Pygame", "Game Development"],
    category: "game",
    github: "https://github.com/Jeffano/The-Battle-of-the-Marauders",
    webapp: "https://youtu.be/togiNx3HCbc?si=hfTkzUUkh7MUKVqy",
  },
  {
    id: 8,
    title: "Sales Forecasting Model",
    date: "September 2022 - April 2023",
    description:
      "Developed a machine learning forecasting model to predict item sales across multiple retail branches. Applied preprocessing and feature engineering, trained models using TensorFlow and XGBoost, and achieved predictions within a 5% error margin. Optimized training workflows to reduce training time by 20% and evaluated performance using MAE, MSE, and R2 metrics.",
    image: SalesForecasting,
    tags: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "Machine Learning",
      "Forecasting",
      "Feature Engineering",
    ],
    category: "ml",
    github: "https://github.com/Jeffano/Sales-Forecaster",
    webapp: "",
  },
  {
    id: 7,
    title: "iFinance Database",
    date: "March 2023 - April 2023",
    description:
      "Built a personal finance management system using Java and JavaFX with a Derby database backend. Implemented double entry bookkeeping across assets, liabilities, income, and expenses, supporting account management, secure authentication, and reporting features such as balance sheets and profit and loss statements.",
    image: iFinance,
    tags: ["Java", "JavaFX", "Derby", "Database Systems"],
    category: "java",
    github: "https://github.com/Jeffano/iFinance-Database",
    webapp: "",
  },
  {
    id: 6,
    title: "Tennis Ball DB",
    date: "February 2023",
    description:
      "Developed a JavaFX database application to manage summer T ball teams, games, and scores. Connected to a Derby database, implemented SQL queries for standings and match updates, and built UI workflows for adding teams and recording results.",
    image: TennisDB,
    tags: ["Java", "JavaFX", "SQL", "Derby", "GUI Development"],
    category: "java",
    github: "https://github.com/Jeffano/Tennis-Ball-Database",
    webapp: "",
  },
  {
    id: 5,
    title: "Money Translate",
    date: "January 2023",
    description:
      "Built a web app that summarizes complex financial documents into clear, beginner friendly explanations. Users upload a PDF and receive an AI generated summary highlighting key concepts and takeaways using a Python and React based workflow.",
    image: MoneyTranslate,
    tags: ["Python", "React", "JavaScript", "NLP"],
    category: "python",
    github: "https://github.com/Jeffano/MoneyTranslate",
    webapp: "",
  },
  {
    id: 4,
    title: "Sorting Method Visualizer",
    date: "September 2022 - December 2022",
    description:
      "Built a Java visualization tool to demonstrate and compare sorting algorithms including Bubble Sort, Merge Sort, and Quick Sort. Implemented real time animations to show element movement and algorithm behavior, helping users understand time complexity tradeoffs.",
    image: SortingMethod,
    tags: ["Java", "Algorithms", "Sorting", "Visualization"],
    category: "java",
    github: "https://github.com/Jeffano/Sorting-Method-Visualizer",
    webapp: "",
  },
  {
    id: 3,
    title: "The Watercooler",
    date: "October 2022",
    description:
      "Built a full stack platform that matches remote employees based on shared interests. Users complete onboarding questions and the system recommends connections, supporting collaboration and social interaction in distributed teams.",
    image: Watercooler,
    tags: ["Python", "JavaScript", "Web App"],
    category: "python",
    github: "https://github.com/Jeffano/TheWatercooler",
    webapp: "",
  },
  {
    id: 2,
    title: "Python Snake Game",
    date: "July 2021",
    description:
      "Built a classic Snake game using Python and Pygame with scoring, audio effects, and real time gameplay. Implemented collision handling, game state management, and responsive controls.",
    image: PythonSnake,
    tags: ["Python", "Pygame", "Game Development"],
    category: "python",
    github: "https://github.com/Jeffano/Snake",
    webapp: "",
  },
  {
    id: 1,
    title: "Java Connect 4 Game",
    date: "July 2020",
    description:
      "Implemented a graphical Connect Four game using Java Swing featuring a 7 by 7 grid, turn based gameplay, win detection, and interactive UI feedback. Built core game state logic and dynamic UI controls for a smooth user experience.",
    image: Connect4,
    tags: ["Java", "Swing", "GUI", "Game Development"],
    category: "java",
    github: "https://github.com/Jeffano/Connect-4",
    webapp: "",
  },
];