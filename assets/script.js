// Projects data
const projects = [
  {
    title: "AI-Based Object Tracking System",
    tools: ["Python", "OpenCV", "TensorFlow", "YOLOv8", "DeepSORT"],
    description: "Developed an object tracking system using YOLOv8 for detection and DeepSORT for robust multi-object tracking. Integrated counting functionality to track and count objects across video frames.",
    achievements: "Successfully tracked and counted multiple object classes in live video feeds with high accuracy and maintained real-time performance.",
    category: "Computer Vision"
  },
  {
    title: "AI-Based Face Recognition System",
    tools: ["Python", "TensorFlow", "OpenCV", "Keras"],
    description: "Developed a face recognition system using Siamese Neural Network architecture with custom embedding model and contrastive loss training.",
    achievements: "Achieved accurate face verification with high true positive rate and integrated real-time webcam input for live authentication.",
    category: "Deep Learning"
  },
  {
    title: "AI-Based Object Detection Model",
    tools: ["Python", "OpenCV", "TensorFlow", "YOLOv8"],
    description: "Developed an object detection model using YOLOv8 for real-time detection of cars, people, and animals in video streams.",
    achievements: "Achieved 85% average precision for object detection with real-time tracking capabilities.",
    category: "Computer Vision"
  },
  {
    title: "Automatic Number Plate Recognition",
    tools: ["Python", "YOLOv8", "EasyOCR", "OpenCV"],
    description: "Built an ANPR system using fine-tuned YOLOv8 model and EasyOCR for text extraction from detected number plates.",
    achievements: "Successfully detected and extracted number plate information with high precision across various vehicle images.",
    category: "Computer Vision"
  },
  {
    title: "RAG-Based Question Answering Chatbot",
    tools: ["Python", "Hugging Face", "FAISS", "LangChain"],
    description: "Built a chatbot using Retrieval-Augmented Generation architecture combining dense document retrieval with generative language models.",
    achievements: "Enabled dynamic, context-rich answers grounded in external documents with high relevance across diverse queries.",
    category: "NLP"
  }
];

// Skills data
const skills = {
  "Programming Languages": ["C", "Java", "Python", "JavaScript"],
  "Frontend Development": ["HTML", "CSS", "Vue.js"],
  "Backend Development": ["Flask", "Django", "Node.js"],
  "Database Management": ["MongoDB", "PostgreSQL", "MySQL"],
  "Natural Language Processing": ["NLTK", "spaCy"],
  "Data Analysis": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"],
  "Machine Learning": ["TensorFlow", "scikit-learn", "Keras"],
  "MLOps Tools": ["Docker", "MLflow", "DVC", "CI/CD"],
  "Cloud Platforms": ["AWS"],
  "Version Control": ["Git", "GitHub"],
  "Deep Learning": ["Hugging Face", "LangChain"]
};

// Navigation functionality
let activeSection = 'home';

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

function updateActiveSection() {
  const sections = ['home', 'about', 'education', 'projects', 'skills', 'contact'];
  const scrollPosition = window.scrollY + 100;

  for (const section of sections) {
    const element = document.getElementById(section);
    if (element) {
      const { offsetTop, offsetHeight } = element;
      if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
        if (activeSection !== section) {
          // Remove active class from all nav items
          document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
          });
          
          // Add active class to current section
          const navItem = document.querySelector(`[onclick="scrollToSection('${section}')"]`);
          if (navItem) {
            navItem.classList.add('active');
          }
          
          activeSection = section;
        }
        break;
      }
    }
  }
}

function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  navMenu.classList.toggle('active');
}

// Populate projects
function populateProjects() {
  const container = document.getElementById('projectsContainer');
  
  projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    
    projectCard.innerHTML = `
      <div class="project-header">
        <h3 class="project-title">${project.title}</h3>
        <span class="project-category">${project.category}</span>
      </div>
      
      <div class="project-tools">
        ${project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
      </div>
      
      <p class="project-description">${project.description}</p>
      
      <div class="project-achievements">
        <p><strong>Key Achievements:</strong> ${project.achievements}</p>
      </div>
    `;
    
    container.appendChild(projectCard);
  });
}

// Populate skills
function populateSkills() {
  const container = document.getElementById('skillsContainer');
  
  Object.entries(skills).forEach(([category, skillList]) => {
    const skillCategory = document.createElement('div');
    skillCategory.className = 'skill-category';
    
    skillCategory.innerHTML = `
      <h3>${category}</h3>
      <div class="skill-tags">
        ${skillList.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
    `;
    
    container.appendChild(skillCategory);
  });
}

// Animation on scroll
function animateOnScroll() {
  const elements = document.querySelectorAll('.project-card, .skill-category, .education-card, .about-card, .contact-card');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  populateProjects();
  populateSkills();
  
  // Set initial styles for animated elements
  const animatedElements = document.querySelectorAll('.project-card, .skill-category, .education-card, .about-card, .contact-card');
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  // Initial animation check
  setTimeout(animateOnScroll, 100);
});

// Event listeners
window.addEventListener('scroll', function() {
  updateActiveSection();
  animateOnScroll();
});

// Close mobile menu when clicking on a nav item
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('nav-item')) {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.remove('active');
  }
});

// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
