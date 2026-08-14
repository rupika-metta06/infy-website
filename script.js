/* ==========================================================================
   INFYSKILL.IN OFFICIAL - ULTRA-ANIMATED JAVASCRIPT LOGIC ENGINE
   ========================================================================== */

const appState = {
  theme: localStorage.getItem('infy_theme') || 'dark',
  role: 'student',
  isLoggedIn: false,
  user: {
    name: 'Alex Morgan',
    email: 'alex.morgan@infyskill.com',
    phone: '+91 9080087187',
    level: 7,
    xp: 2450,
    maxXp: 3000,
    streak: 14
  },
  activeTab: 'home',
  playgroundLang: 'web',
  webCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Poppins', sans-serif; background: #0f172a; color: #fff; text-align: center; padding: 30px; }
    h2 { color: #2563eb; }
    .btn { background: #10b981; color: #fff; padding: 10px 20px; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }
  </style>
</head>
<body>
  <h2>Welcome to InfySkill Code Sandbox!</h2>
  <p>Learn. Grow. Get Hired.</p>
  <button class="btn" onclick="alert('InfySkill JavaScript Code Working!')">Click Test</button>
</body>
</html>`,
  pythonCode: `# InfySkill Python AI Script
import math

def calculate_placement_readiness(xp, cgpa):
    score = (xp / 30) + (cgpa * 7)
    return min(99.9, round(score, 2))

readiness = calculate_placement_readiness(2450, 8.6)
print(f"Candidate Placement Readiness: {readiness}%")
print("Target Companies: Amazon, Google, TCS, Microsoft")
`,
  javaCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("InfySkill Java Enterprise Sandbox Initialized...");
        System.out.println("Status: Microservices Candidate Round 1 Ready.");
    }
}`,
  sqlCode: `SELECT student_id, name, skill_xp, placement_odds 
FROM candidates 
WHERE placement_odds > 90.0 
ORDER BY skill_xp DESC;`
};

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initPlaygroundCode();
  generateAIRoadmap();
  renderAdminChart();
  drawCertQR();
  updateResumePreview();
  initFlashcards();
  initStatsObserver();
  // Automatically trigger count-up on startup with a brief natural delay
  setTimeout(() => {
    animateStatsCounters();
  }, 350);
});

// --- TOGGLE BETWEEN REGISTRATION & QUICK LOGIN ONBOARDING CARDS ---
function toggleOnboardingMode(mode) {
  const regCard = document.getElementById('introRegisterCard');
  const loginCard = document.getElementById('introLoginCard');

  if (mode === 'login') {
    if (regCard) regCard.style.display = 'none';
    if (loginCard) loginCard.style.display = 'block';
  } else {
    if (loginCard) loginCard.style.display = 'none';
    if (regCard) regCard.style.display = 'block';
  }
}

// --- ENTER AS GUEST HANDLER ---
function enterAsGuest() {
  appState.isLoggedIn = false;
  appState.isGuest = true;

  const introScreen = document.getElementById('onboardingIntroScreen');
  if (introScreen) {
    introScreen.style.opacity = '0';
    setTimeout(() => {
      introScreen.style.display = 'none';
      animateStatsCounters();
    }, 450);
  }

  // Hide role selector dropdown in guest mode
  const roleSelector = document.getElementById('roleSelector');
  if (roleSelector) roleSelector.style.display = 'none';

  // Show direct Register button without any options
  const guestRegisterBtn = document.getElementById('guestRegisterBtn');
  if (guestRegisterBtn) guestRegisterBtn.style.display = 'inline-flex';

  // Hide student gamification bar for guest
  const gamifyBar = document.getElementById('gamifyBar');
  if (gamifyBar) gamifyBar.style.display = 'none';

  // Hide My Portal Dashboard button in hero section for guest
  const heroPortalBtn = document.getElementById('heroPortalBtn');
  if (heroPortalBtn) heroPortalBtn.style.display = 'none';

  // Clear auth container in navbar
  const headerContainer = document.getElementById('authHeaderContainer');
  if (headerContainer) headerContainer.innerHTML = '';

  switchTab('home');
}

// --- OPEN ONBOARDING MODAL ---
function openOnboardingModal(mode = 'register') {
  toggleOnboardingMode(mode);
  const introScreen = document.getElementById('onboardingIntroScreen');
  if (introScreen) {
    introScreen.style.display = 'flex';
    setTimeout(() => {
      introScreen.style.opacity = '1';
    }, 10);
  }
}

// --- QUICK LOGIN HANDLER (ONLY NAME & PHONE NUMBER) ---
function submitOnboardingQuickLogin(e) {
  if (e) e.preventDefault();

  const name = document.getElementById('loginName')?.value.trim() || 'Alex Morgan';
  const countryCode = document.getElementById('loginCountryCode')?.value || '+91';
  const rawPhone = document.getElementById('loginPhone')?.value.trim() || '9080087187';
  const fullPhone = `${countryCode} ${rawPhone}`;

  appState.user.name = name;
  appState.user.phone = fullPhone;
  appState.isLoggedIn = true;
  appState.isGuest = false;

  // Hide Intro Screen
  const introScreen = document.getElementById('onboardingIntroScreen');
  if (introScreen) {
    introScreen.style.opacity = '0';
    setTimeout(() => {
      introScreen.style.display = 'none';
      animateStatsCounters();
    }, 450);
  }

  // Hide guest register button
  const guestRegisterBtn = document.getElementById('guestRegisterBtn');
  if (guestRegisterBtn) guestRegisterBtn.style.display = 'none';

  // Update Dynamic User Text
  if (document.getElementById('resName')) document.getElementById('resName').value = name;
  updateResumePreview();

  updateRoleUI(appState.role);
  triggerConfetti();
  setTimeout(() => animateStatsCounters(), 300);
}

// --- FULL-SCREEN ONBOARDING REGISTRATION INTRO HANDLER ---
function submitOnboardingIntro(e) {
  if (e) e.preventDefault();

  const name = document.getElementById('introName')?.value.trim() || 'Alex Morgan';
  const email = document.getElementById('introEmail')?.value.trim() || 'alex.morgan@infyskill.com';
  const countryCode = document.getElementById('introCountryCode')?.value || '+91';
  const rawPhone = document.getElementById('introPhone')?.value.trim() || '9080087187';
  const fullPhone = `${countryCode} ${rawPhone}`;
  const role = document.getElementById('introRoleSelect')?.value || 'student';

  appState.user.name = name;
  appState.user.email = email;
  appState.user.phone = fullPhone;
  appState.role = role;
  appState.isLoggedIn = true;
  appState.isGuest = false;

  // Hide Intro Screen
  const introScreen = document.getElementById('onboardingIntroScreen');
  if (introScreen) {
    introScreen.style.opacity = '0';
    setTimeout(() => {
      introScreen.style.display = 'none';
      animateStatsCounters();
    }, 450);
  }

  // Hide guest register button
  const guestRegisterBtn = document.getElementById('guestRegisterBtn');
  if (guestRegisterBtn) guestRegisterBtn.style.display = 'none';

  // Update Dynamic User Text in Dashboards
  if (document.getElementById('resName')) document.getElementById('resName').value = name;
  if (document.getElementById('resContact')) document.getElementById('resContact').value = `${email} | ${fullPhone} | Visakhapatnam, AP`;
  updateResumePreview();

  updateRoleUI(role);
  triggerConfetti();
  setTimeout(() => animateStatsCounters(), 300);
}

function switchRole(role) {
  appState.role = role;
  appState.isLoggedIn = true;
  appState.isGuest = false;

  updateRoleUI(role);
}

function updateRoleUI(role) {
  const gamifyBar = document.getElementById('gamifyBar');
  const headerContainer = document.getElementById('authHeaderContainer');
  const heroPortalBtn = document.getElementById('heroPortalBtn');
  const name = appState.user.name || 'Alex Morgan';
  const phone = appState.user.phone || '+91 9080087187';

  // Manage Hero Portal Dashboard button based on login status
  if (heroPortalBtn) {
    if (appState.isLoggedIn && !appState.isGuest) {
      heroPortalBtn.style.display = 'inline-flex';
      if (role === 'student') {
        heroPortalBtn.innerHTML = '<i class="fa-solid fa-user-graduate"></i> My Portal Dashboard';
        heroPortalBtn.onclick = () => switchTab('student-dash');
      } else if (role === 'trainer') {
        heroPortalBtn.innerHTML = '<i class="fa-solid fa-chalkboard-user"></i> My Trainer Console';
        heroPortalBtn.onclick = () => switchTab('trainer-dash');
      } else if (role === 'recruiter') {
        heroPortalBtn.innerHTML = '<i class="fa-solid fa-building-user"></i> My Recruiter Portal';
        heroPortalBtn.onclick = () => switchTab('recruiter-dash');
      } else if (role === 'admin') {
        heroPortalBtn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Admin Control Center';
        heroPortalBtn.onclick = () => switchTab('admin-dash');
      }
    } else {
      heroPortalBtn.style.display = 'none';
    }
  }

  if (role === 'student') {
    if (document.getElementById('studentWelcomeName')) document.getElementById('studentWelcomeName').innerText = name;
    if (document.getElementById('studentSubtext')) {
      document.getElementById('studentSubtext').innerHTML = `
        <span><i class="fa-solid fa-phone" style="color:var(--accent-emerald);"></i> ${phone}</span>
        <span><i class="fa-solid fa-location-dot" style="color:var(--accent-blue);"></i> Visakhapatnam, AP</span>
        <span style="color:var(--accent-emerald); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Placement Eligible</span>
      `;
    }
    if (document.getElementById('xpText')) {
      document.getElementById('xpText').innerText = `${appState.user.xp.toLocaleString()}`;
    }
    if (document.getElementById('streakCount')) {
      document.getElementById('streakCount').innerText = `${appState.user.streak}`;
    }
    if (document.getElementById('xpBarFill')) {
      const pct = Math.min(100, Math.round((appState.user.xp / appState.user.maxXp) * 100));
      document.getElementById('xpBarFill').style.width = `${pct}%`;
    }

    if (headerContainer) {
      headerContainer.innerHTML = `
        <div style="display:flex; align-items:center; gap:0.5rem; background:var(--bg-tertiary); padding:0.3rem 0.75rem 0.3rem 0.3rem; border-radius:var(--radius-full); border:1px solid var(--border-color); cursor:pointer;" onclick="switchTab('student-dash')" title="View Student Dashboard">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="${name}" class="avatar-img">
          <div style="text-align:left;">
            <span style="display:block; font-size:0.8rem; font-weight:700; line-height:1.1;">${name}</span>
            <span style="font-size:0.65rem; color:var(--accent-blue); font-weight:600;">Student • Lvl ${appState.user.level}</span>
          </div>
        </div>
      `;
    }
    switchTab('student-dash');
  } else if (role === 'trainer') {
    if (gamifyBar) gamifyBar.style.display = 'none';
    if (document.getElementById('trainerWelcomeName')) document.getElementById('trainerWelcomeName').innerText = name;
    if (document.getElementById('trainerSubtext')) {
      document.getElementById('trainerSubtext').innerText = `Instructor Console (${phone}) • 3 Active Batches • 180 Students`;
    }

    if (headerContainer) {
      headerContainer.innerHTML = `
        <div style="display:flex; align-items:center; gap:0.5rem; background:var(--bg-tertiary); padding:0.3rem 0.75rem 0.3rem 0.3rem; border-radius:var(--radius-full); border:1px solid var(--border-color); cursor:pointer;" onclick="switchTab('trainer-dash')" title="View Trainer Dashboard">
          <div style="width:36px; height:36px; border-radius:50%; background:var(--accent-emerald); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700; font-size:0.85rem;">
            T
          </div>
          <div style="text-align:left;">
            <span style="display:block; font-size:0.8rem; font-weight:700; line-height:1.1;">${name}</span>
            <span style="font-size:0.65rem; color:var(--accent-emerald); font-weight:600;">Instructor / Trainer</span>
          </div>
        </div>
      `;
    }
    switchTab('trainer-dash');
  } else if (role === 'recruiter') {
    if (gamifyBar) gamifyBar.style.display = 'none';
    if (document.getElementById('recruiterWelcomeName')) document.getElementById('recruiterWelcomeName').innerText = name;
    if (document.getElementById('recruiterSubtext')) {
      document.getElementById('recruiterSubtext').innerText = `Hiring Recruiter Console (${phone}) • 4 Jobs Posted • 142 AI Evaluated Candidates`;
    }

    if (headerContainer) {
      headerContainer.innerHTML = `
        <div style="display:flex; align-items:center; gap:0.5rem; background:var(--bg-tertiary); padding:0.3rem 0.75rem 0.3rem 0.3rem; border-radius:var(--radius-full); border:1px solid var(--border-color); cursor:pointer;" onclick="switchTab('recruiter-dash')" title="View Recruiter Dashboard">
          <div style="width:36px; height:36px; border-radius:50%; background:var(--accent-amber); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700; font-size:0.85rem;">
            R
          </div>
          <div style="text-align:left;">
            <span style="display:block; font-size:0.8rem; font-weight:700; line-height:1.1;">${name}</span>
            <span style="font-size:0.65rem; color:var(--accent-amber); font-weight:600;">Hiring Recruiter</span>
          </div>
        </div>
      `;
    }
    switchTab('recruiter-dash');
  } else if (role === 'admin') {
    if (gamifyBar) gamifyBar.style.display = 'none';
    if (document.getElementById('adminWelcomeName')) document.getElementById('adminWelcomeName').innerText = name;
    if (document.getElementById('adminSubtext')) {
      document.getElementById('adminSubtext').innerText = `System Administrator (${phone}) • 10,000+ Students • 5,420 QR Credentials`;
    }

    if (headerContainer) {
      headerContainer.innerHTML = `
        <div style="display:flex; align-items:center; gap:0.5rem; background:var(--bg-tertiary); padding:0.3rem 0.75rem 0.3rem 0.3rem; border-radius:var(--radius-full); border:1px solid var(--border-color); cursor:pointer;" onclick="switchTab('admin-dash')" title="View Admin Control Center">
          <div style="width:36px; height:36px; border-radius:50%; background:var(--accent-pink); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700; font-size:0.85rem;">
            A
          </div>
          <div style="text-align:left;">
            <span style="display:block; font-size:0.8rem; font-weight:700; line-height:1.1;">${name}</span>
            <span style="font-size:0.65rem; color:var(--accent-pink); font-weight:600;">System Administrator</span>
          </div>
        </div>
      `;
    }
    switchTab('admin-dash');
  }
}

// --- ANIMATED COUNTERS ENGINE (RUNS ON FIRST ENTRY & SCROLL) ---
let statsCounterAnimationId = null;
let statsHasAnimated = false;

function initStatsObserver() {
  const statsSection = document.getElementById('homeStatsSection') || document.querySelector('.stats-section');
  if (!statsSection) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsHasAnimated) {
          animateStatsCounters();
        }
      });
    }, { threshold: 0.15 });

    observer.observe(statsSection);
  }
}

function animateStatsCounters(force = false) {
  const counters = [
    { id: 'statTrained', target: 9000, suffix: '+' },
    { id: 'statColleges', target: 20, suffix: '+' },
    { id: 'statPlaced', target: 700, suffix: '+' },
    { id: 'statYears', target: 3, suffix: '+' }
  ];

  // Check elements exist
  const firstEl = document.getElementById('statTrained');
  if (!firstEl) return;

  // If already animated and not forced, ensure final values are shown
  if (statsHasAnimated && !force) {
    counters.forEach(c => {
      const el = document.getElementById(c.id);
      if (el) el.innerText = c.target.toLocaleString() + c.suffix;
    });
    return;
  }

  if (statsCounterAnimationId) {
    cancelAnimationFrame(statsCounterAnimationId);
  }

  // Initialize display to 0+
  counters.forEach(c => {
    const el = document.getElementById(c.id);
    if (el) el.innerText = '0' + c.suffix;
  });

  const duration = 2200; // 2.2 seconds smooth counting
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Smooth Ease-Out Cubic Curve: starts lively, decelerates smoothly into the target
    const easeProgress = 1 - Math.pow(1 - progress, 3);

    counters.forEach(c => {
      const el = document.getElementById(c.id);
      if (!el) return;

      const currentVal = Math.floor(easeProgress * c.target);
      el.innerText = currentVal.toLocaleString() + c.suffix;
    });

    if (progress < 1) {
      statsCounterAnimationId = requestAnimationFrame(step);
    } else {
      // Guarantee exact final numbers & mark as completed
      counters.forEach(c => {
        const el = document.getElementById(c.id);
        if (el) el.innerText = c.target.toLocaleString() + c.suffix;
      });
      statsCounterAnimationId = null;
      statsHasAnimated = true;
    }
  }

  statsCounterAnimationId = requestAnimationFrame(step);
}

// --- CONFETTI ANIMATION ---
function triggerConfetti() {
  for (let i = 0; i < 35; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.top = '-10px';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = ['#2563eb', '#10b981', '#ec4899', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 5)];
    confetti.style.borderRadius = '50%';
    confetti.style.zIndex = '999';
    confetti.style.pointerEvents = 'none';
    confetti.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}

// --- TAB SWITCHER LOGIC ---
function switchTab(tabId) {
  appState.activeTab = tabId;

  document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-link-btn').forEach(btn => btn.classList.remove('active'));

  const targetView = document.getElementById(`view-${tabId}`);
  const targetBtn = document.getElementById(`nav-${tabId}`);

  if (targetView) targetView.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (tabId === 'admin-dash' || tabId === 'admin') renderAdminChart();
}

// --- THEME TOGGLE ---
function toggleTheme() {
  appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', appState.theme);
  localStorage.setItem('infy_theme', appState.theme);

  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.className = appState.theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
}

function initTheme() {
  document.documentElement.setAttribute('data-theme', appState.theme);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.className = appState.theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
}

// --- HERO QUICK AI TEST ---
function runQuickAIAnalysis() {
  const domain = document.getElementById('quickDomainSelect').value;
  const box = document.getElementById('quickAIResult');
  box.style.display = 'block';

  box.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Evaluating interview readiness for ${domain.toUpperCase()}...`;

  setTimeout(() => {
    box.innerHTML = `
      <strong style="color:var(--accent-emerald);"><i class="fa-solid fa-circle-check"></i> Readiness Score: 94.8%</strong>
      <p style="margin-top:0.25rem; color:var(--text-primary);">Strong match for Amazon & Google ${domain} developer roles! Recommended next step: Complete 1 Mock Interview in AI Career Suite.</p>
    `;
    triggerConfetti();
  }, 600);
}

// --- AI CAREER SUITE FUNCTIONS ---
function showAISubTool(subId, btnEl = null) {
  // Hide all subtool panels
  const subIds = ['roadmap', 'resume-ats', 'predictor'];
  subIds.forEach(id => {
    const el = document.getElementById(`ai-sub-${id}`);
    if (el) el.style.display = 'none';
  });

  // Display the selected subtool panel
  const targetEl = document.getElementById(`ai-sub-${subId}`);
  if (targetEl) targetEl.style.display = 'block';

  // Remove primary highlight from all subtool buttons and set to secondary
  const allButtons = document.querySelectorAll('.ai-subtool-btn');
  allButtons.forEach(btn => {
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-secondary');
  });

  // Highlight the clicked/selected button with primary blue gradient
  const activeBtn = btnEl || document.getElementById(`btn-sub-${subId}`);
  if (activeBtn) {
    activeBtn.classList.remove('btn-secondary');
    activeBtn.classList.add('btn-primary');
  }
}

// Comprehensive Database of 14 Industry-Aligned Career Roadmaps
const careerRoadmapsDatabase = {
  fullstack_ai: {
    title: "Full-Stack Web & AI Agent Engineer",
    icon: "🚀",
    ctc: "₹8 - 22 LPA",
    demand: "🔥 High Demand",
    duration: "16 Weeks • 4 Phases",
    tools: ["React 19", "FastAPI", "Python", "LangGraph", "Pinecone", "Docker", "AWS", "PostgreSQL"],
    capstone: "Autonomous Customer Support Multi-Agent System with Real-Time CRM & Vector Memory",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Modern Frontend & Component Architecture", desc: "Master JavaScript (ES6+), TypeScript, React 19, Tailwind CSS, component state management (Zustand), and responsive UX." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Python Backend & Microservices", desc: "Build scalable asynchronous REST APIs with FastAPI, SQLAlchemy ORM, PostgreSQL database design, JWT authentication, and Redis caching." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "AI Agents & Vector RAG Pipelines", desc: "Integrate LangChain & LangGraph multi-agent workflows, OpenAI/Gemini APIs, embedding models, and Pinecone/Qdrant vector databases." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "Cloud Deployment & Production MLOps", desc: "Containerize with Docker, set up GitHub Actions CI/CD, deploy to AWS ECS/EKS, configure monitoring, and complete production capstone." }
    ]
  },
  data_scientist: {
    title: "Data Scientist & Machine Learning Engineer",
    icon: "📊",
    ctc: "₹7 - 20 LPA",
    demand: "🔥 Very High Demand",
    duration: "16 Weeks • 4 Phases",
    tools: ["Python", "Pandas", "PyTorch", "Scikit-Learn", "MLflow", "FastAPI", "Docker", "Seaborn"],
    capstone: "Real-Time Financial Fraud Detection & Customer Churn Predictive Modeling Engine",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Python for Data Science & EDA", desc: "NumPy arrays, Pandas data wrangling, data cleaning, exploratory data analysis, and advanced Matplotlib/Seaborn visualizations." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Statistical Modeling & Classical ML", desc: "Hypothesis testing, Regression, Decision Trees, Random Forests, XGBoost, feature engineering, and model validation with Scikit-Learn." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Deep Learning & Neural Networks", desc: "PyTorch fundamentals, Convolutional Neural Networks (CNNs), Recurrent Networks (LSTMs), and Transformer architectures from scratch." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "MLOps & Model Deployment", desc: "Model tracking with MLflow, containerizing inference endpoints using FastAPI & Docker, cloud deployment, and live model monitoring." }
    ]
  },
  genai_architect: {
    title: "Generative AI & LLM Systems Architect",
    icon: "🤖",
    ctc: "₹12 - 30 LPA",
    demand: "⚡ Exponential Demand",
    duration: "16 Weeks • 4 Phases",
    tools: ["LangGraph", "LangChain", "HuggingFace", "vLLM", "Qdrant", "LoRA/QLoRA", "Ollama", "Python"],
    capstone: "Enterprise Legal & Technical Document Analysis Multi-Agent Engine with Citation Verification",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Transformer Architecture & Prompting", desc: "Self-attention mechanisms, tokenization, positional embeddings, advanced prompt engineering (Chain-of-Thought, ReAct), and API integrations." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Production RAG & Vector Embeddings", desc: "Chunking strategies, hybrid search (BM25 + Dense Vectors), reranking pipelines (Cohere), and metadata filtering in Vector DBs." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Fine-Tuning & Open-Source LLMs", desc: "Parameter-efficient fine-tuning with LoRA & QLoRA, dataset curation, HuggingFace Transformers, and high-throughput vLLM serving." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "Multi-Agent Systems & AI Governance", desc: "Autonomous agent state graphs with LangGraph/CrewAI, guardrails (NeMo), hallucination evaluation, and security auditing." }
    ]
  },
  cloud_devops: {
    title: "Cloud DevOps & SRE Engineer (AWS / Kubernetes)",
    icon: "☁️",
    ctc: "₹8 - 24 LPA",
    demand: "🔥 High Demand",
    duration: "16 Weeks • 4 Phases",
    tools: ["AWS", "Kubernetes", "Docker", "Terraform", "ArgoCD", "Prometheus", "Grafana", "Linux"],
    capstone: "Multi-Region High Availability Zero-Downtime EKS Microservices Deployment with GitOps",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Linux & Shell Automation", desc: "Linux system administration, permissions, networking (DNS, Subnets, Firewalls), Bash shell scripting, and Git version control workflows." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Containerization & Cloud Infrastructure", desc: "Docker multi-stage builds, container security, AWS core services (EC2, VPC, S3, IAM, RDS), and Infrastructure as Code with Terraform." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Kubernetes Orchestration & GitOps", desc: "Kubernetes pods, services, ingress, Helm charts, stateful sets, ArgoCD GitOps continuous deployment, and automated canary rollouts." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "Observability & SRE Reliability", desc: "Full-stack observability with Prometheus & Grafana, centralized logging (ELK/Loki), chaos engineering, and incident response SLAs." }
    ]
  },
  java_microservices: {
    title: "Enterprise Java & Microservices Developer",
    icon: "☕",
    ctc: "₹7 - 18 LPA",
    demand: "🔥 Steady High Demand",
    duration: "16 Weeks • 4 Phases",
    tools: ["Java 21", "Spring Boot 3", "Apache Kafka", "Hibernate", "PostgreSQL", "Docker", "JUnit 5"],
    capstone: "Distributed Banking & Real-Time Payment Gateway Microservices Architecture",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Core Java 21 Mastery", desc: "OOP principles, Collections framework, Multithreading, Concurrency utilities, Stream API, Lambda expressions, and JVM memory management." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Spring Boot 3 & Persistence", desc: "Spring Core, Dependency Injection, Spring MVC REST APIs, Spring Data JPA, Hibernate ORM, transactions, and PostgreSQL integration." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Distributed Microservices & Event Streaming", desc: "Service discovery (Eureka), API Gateway, Resilience4j circuit breakers, Spring Cloud Config, and asynchronous Apache Kafka event streaming." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "Security, Testing & Cloud Native", desc: "Spring Security with OAuth2 & JWT tokens, unit testing with JUnit 5 & Mockito, Docker containerization, and Kubernetes deployment." }
    ]
  },
  python_backend: {
    title: "Python Backend & Automation Specialist",
    icon: "🐍",
    ctc: "₹6 - 16 LPA",
    demand: "🔥 High Demand",
    duration: "14 Weeks • 4 Phases",
    tools: ["Python 3.12", "FastAPI", "Django", "Redis", "Celery", "PostgreSQL", "PyTest", "Docker"],
    capstone: "High-Throughput Real-Time Notification & Data Pipeline Processing Engine",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 3", title: "Advanced Python & AsyncIO", desc: "Generators, decorators, context managers, AsyncIO asynchronous programming, OOP design patterns, and type hints." },
      { num: "Phase 2", weeks: "Weeks 4 - 7", title: "FastAPI & Django Web Frameworks", desc: "FastAPI dependency injection, Pydantic validation, Django ORM, PostgreSQL database design, and Redis in-memory caching." },
      { num: "Phase 3", weeks: "Weeks 8 - 11", title: "Distributed Task Queues & APIs", desc: "Asynchronous task execution with Celery & RabbitMQ, WebSockets for live bidirectional streaming, and GraphQL API design." },
      { num: "Phase 4", weeks: "Weeks 12 - 14", title: "Testing, Automation & Deployment", desc: "Automated unit/integration testing with PyTest, web automation with Playwright, Docker containerization, and AWS hosting." }
    ]
  },
  cybersecurity: {
    title: "Cybersecurity Analyst & Ethical Hacker",
    icon: "🛡️",
    ctc: "₹7 - 20 LPA",
    demand: "🔥 High Demand",
    duration: "16 Weeks • 4 Phases",
    tools: ["Kali Linux", "Wireshark", "Burp Suite", "Nmap", "Metasploit", "Splunk", "Python"],
    capstone: "Complete Vulnerability Assessment & Penetration Testing (VAPT) Audit of Enterprise Portal",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Networking & Security Fundamentals", desc: "TCP/IP suite, OSI layers, subnets, DNS, packet inspection with Wireshark, cryptography fundamentals (AES, RSA, Hashing), and Linux basics." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Web Application Pentesting (OWASP Top 10)", desc: "Hands-on exploitation of SQLi, Cross-Site Scripting (XSS), CSRF, IDOR, and Broken Authentication using Burp Suite." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Network Penetration & Privilege Escalation", desc: "Reconnaissance with Nmap, vulnerability scanning, Metasploit exploitation, Linux/Windows privilege escalation, and active directory attacks." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "SOC Operations & Incident Response", desc: "Security Information & Event Management (SIEM) with Splunk/ELK, threat hunting, log analysis, malware analysis basics, and compliance." }
    ]
  },
  mobile_developer: {
    title: "Mobile App Developer (Flutter & React Native)",
    icon: "📱",
    ctc: "₹6 - 18 LPA",
    demand: "🔥 High Demand",
    duration: "14 Weeks • 4 Phases",
    tools: ["Flutter", "Dart", "React Native", "Firebase", "Supabase", "Xcode", "Android Studio"],
    capstone: "Full-Featured On-Demand Delivery Mobile Application with Live GPS & Payment Gateway",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 3", title: "Dart & Flutter UI Mastery", desc: "Dart object-oriented programming, Flutter widget tree, responsive layouts, Material 3 design tokens, and smooth UI animations." },
      { num: "Phase 2", weeks: "Weeks 4 - 7", title: "State Management & Device Features", desc: "Robust state management with Bloc / Riverpod / Redux, native device APIs (Camera, Location GPS, Biometric Auth, Local Storage)." },
      { num: "Phase 3", weeks: "Weeks 8 - 11", title: "Cloud Backend & Offline Persistence", desc: "Firebase Cloud Firestore, Supabase authentication, Push notifications (FCM), REST API consumption, and offline SQLite caching." },
      { num: "Phase 4", weeks: "Weeks 12 - 14", title: "Testing, CI/CD & App Store Release", desc: "Automated widget and integration testing, fastlane build automation, code signing, and publishing to Google Play & Apple App Store." }
    ]
  },
  ev_powertrain: {
    title: "Electric Vehicle (EV) Powertrain & BMS Engineer",
    icon: "🚗",
    ctc: "₹7 - 18 LPA",
    demand: "⚡ Emerging Core Tech",
    duration: "16 Weeks • 4 Phases",
    tools: ["MATLAB", "Simulink", "CANoe", "SolidWorks", "Embedded C", "Ansys Maxwell"],
    capstone: "Complete 72V Li-Ion EV Battery Pack Simulation, Thermal Analysis & BMS Control Algorithm",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "EV Architecture & Energy Storage", desc: "Electric vehicle powertrain configurations, battery chemistries (LFP, NMC), cell chemistry modeling, and battery pack capacity sizing." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Battery Management Systems (BMS)", desc: "State of Charge (SoC) estimation algorithms (Coulomb counting & Kalman filter), passive/active cell balancing, and overvoltage protection." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Motor Control & MATLAB Simulation", desc: "BLDC & PMSM motor characteristics, inverter topologies, Field Oriented Control (FOC), and Simulink powertrain modeling." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "CAN Communication & Thermal Safety", desc: "CAN Bus protocol, thermal runaway mitigation, regenerative braking integration, and Hardware-in-the-Loop (HIL) testing." }
    ]
  },
  iot_embedded: {
    title: "IoT & Embedded Systems Firmware Engineer",
    icon: "🔌",
    ctc: "₹6 - 16 LPA",
    demand: "🔥 High Growth",
    duration: "14 Weeks • 4 Phases",
    tools: ["Embedded C", "ESP-IDF", "FreeRTOS", "Arduino", "MQTT", "AWS IoT Core", "KiCAD"],
    capstone: "Industrial IoT Edge Monitoring & Predictive Machine Maintenance Gateway",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 3", title: "Embedded C & Microcontroller Core", desc: "Low-level C pointers, bitwise operations, memory layout, registers, and ARM Cortex / ESP32 architecture fundamentals." },
      { num: "Phase 2", weeks: "Weeks 4 - 7", title: "Communication Protocols & Hardware", desc: "UART, I2C, SPI, ADC/DAC peripherals, interrupt service routines (ISRs), sensor interfacing, and custom PCB schematic design in KiCAD." },
      { num: "Phase 3", weeks: "Weeks 8 - 11", title: "Real-Time OS & Wireless IoT", desc: "FreeRTOS multitasking, task synchronization, semaphores, queues, Wi-Fi, BLE Bluetooth Low Energy, and LoRaWAN long-range telemetry." },
      { num: "Phase 4", weeks: "Weeks 12 - 14", title: "Cloud IoT & Over-the-Air (OTA) Updates", desc: "MQTT pub/sub communication, AWS IoT Core integration, secure bootloaders, firmware OTA updates, and power optimization." }
    ]
  },
  vlsi_design: {
    title: "VLSI & Semiconductor Design Engineer",
    icon: "🔬",
    ctc: "₹8 - 25 LPA",
    demand: "💎 Premium Tech",
    duration: "16 Weeks • 4 Phases",
    tools: ["Verilog", "SystemVerilog", "ModelSim", "Xilinx Vivado", "Cadence Tools", "FPGA"],
    capstone: "Complete 32-Bit RISC-V Processor Core RTL Design, Simulation & FPGA Emulation",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Digital Electronics & CMOS Design", desc: "Combinational and sequential circuits, finite state machines (FSMs), setup and hold times, CMOS transistor physics, and logic synthesis." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Verilog RTL Modeling & Simulation", desc: "Verilog HDL coding for synthesis, structural and behavioral modeling, testbench creation, and functional verification in ModelSim." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "SystemVerilog & Verification (UVM)", desc: "SystemVerilog OOP verification, constrained random testing, coverage-driven verification, assertions (SVA), and UVM methodology." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "ASIC Physical Design & FPGA Flow", desc: "Static Timing Analysis (STA), clock tree synthesis, place and route (P&R), DRC/LVS checks, and deploying designs to Xilinx FPGAs." }
    ]
  },
  uiux_designer: {
    title: "UI/UX Product Designer & Design Systems Lead",
    icon: "🎨",
    ctc: "₹6 - 18 LPA",
    demand: "🔥 High Demand",
    duration: "12 Weeks • 4 Phases",
    tools: ["Figma", "FigJam", "Adobe XD", "Miro", "Notion", "Protopie", "Webflow"],
    capstone: "Full End-to-End Fintech Mobile & Web App Design System with Usability Validation",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 3", title: "User Research & Information Architecture", desc: "User interviews, persona building, empathy maps, journey mapping, task flows, sitemaps, and low-fidelity wireframing." },
      { num: "Phase 2", weeks: "Weeks 4 - 6", title: "Visual Design & UI Principles", desc: "Typography scales, harmonious color theory, grid systems, spatial rhythm, visual hierarchy, and high-fidelity interface design in Figma." },
      { num: "Phase 3", weeks: "Weeks 7 - 9", title: "Design Systems & Interactive Prototyping", desc: "Reusable component libraries, auto-layout, component variants, design tokens, micro-interactions, and high-fidelity prototypes." },
      { num: "Phase 4", weeks: "Weeks 10 - 12", title: "Usability Testing, Accessibility & Portfolio", desc: "Moderated usability testing, heuristic evaluation, WCAG 2.1 accessibility compliance, developer handoff, and portfolio case studies." }
    ]
  },
  blockchain_web3: {
    title: "Web3 & Smart Contract Security Engineer",
    icon: "⛓️",
    ctc: "₹9 - 25 LPA",
    demand: "⚡ High Growth",
    duration: "16 Weeks • 4 Phases",
    tools: ["Solidity", "Ethereum", "Foundry", "Hardhat", "Ethers.js", "IPFS", "Web3.js"],
    capstone: "Decentralized Multi-Token Staking & Lending Protocol with Comprehensive Security Audit",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 4", title: "Blockchain & Ethereum Core", desc: "Cryptography fundamentals (Merkle trees, SHA-256, Elliptic curve keys), consensus mechanisms (PoS), EVM execution, and Gas mechanics." },
      { num: "Phase 2", weeks: "Weeks 5 - 8", title: "Solidity & Smart Contract Standards", desc: "Solidity 0.8+ syntax, contract inheritance, events, modifier patterns, ERC-20 token standard, ERC-721 NFTs, and Hardhat development." },
      { num: "Phase 3", weeks: "Weeks 9 - 12", title: "Smart Contract Security & Auditing", desc: "Reentrancy attacks, flash loan attacks, integer overflow protection, access control vulnerabilities, and fuzz testing using Foundry." },
      { num: "Phase 4", weeks: "Weeks 13 - 16", title: "DeFi Protocols & dApp Integration", desc: "Automated Market Makers (AMMs), decentralized lending pools, The Graph indexing, and building web frontends with Ethers.js & React." }
    ]
  },
  product_manager: {
    title: "Technical Product Manager (Agile & AI Tech)",
    icon: "💼",
    ctc: "₹10 - 24 LPA",
    demand: "👑 Executive Demand",
    duration: "14 Weeks • 4 Phases",
    tools: ["Jira", "Linear", "Mixpanel", "Amplitude", "Figma", "Notion", "Google Analytics"],
    capstone: "Complete Product PRD, Market Strategy & Feature Roadmap for an AI Hiring SaaS Platform",
    phases: [
      { num: "Phase 1", weeks: "Weeks 1 - 3", title: "Product Discovery & Market Validation", desc: "Market sizing (TAM/SAM/SOM), competitive analysis, customer interview techniques, problem-solution fit, and value proposition design." },
      { num: "Phase 2", weeks: "Weeks 4 - 7", title: "PRD Specifications & Feature Scoping", desc: "Writing comprehensive Product Requirement Documents (PRDs), user stories, acceptance criteria, MoSCoW prioritization, and MVP scoping." },
      { num: "Phase 3", weeks: "Weeks 8 - 11", title: "Agile Execution & Cross-Functional Leadership", desc: "Scrum ceremonies, backlog refinement, sprint planning in Jira/Linear, engineering collaboration, and stakeholder communication." },
      { num: "Phase 4", weeks: "Weeks 12 - 14", title: "Product Analytics & Growth Strategy", desc: "Retention funnels, cohort analysis (Mixpanel/Amplitude), North Star metrics, A/B testing frameworks, and Go-To-Market (GTM) launches." }
    ]
  }
};

function generateAIRoadmap() {
  const selectEl = document.getElementById('roadmapTargetSelect');
  const target = selectEl ? selectEl.value : '';
  const container = document.getElementById('roadmapOutputContainer');

  if (!container) return;

  // If no career selected yet, show initial prompt
  if (!target || !careerRoadmapsDatabase[target]) {
    container.innerHTML = `
      <div id="roadmapInitialPrompt" style="text-align:center; padding:3.5rem 1.5rem; background:var(--bg-secondary); border-radius:16px; border:1px dashed var(--border-color);">
        <i class="fa-solid fa-compass-drafting" style="font-size:3rem; color:var(--accent-blue); opacity:0.6; margin-bottom:1rem; display:inline-block;"></i>
        <h4 style="font-size:1.2rem; color:var(--text-primary); margin-bottom:0.4rem;">Select a Career Track Above</h4>
        <p style="color:var(--text-secondary); font-size:0.9rem; max-width:520px; margin:0 auto;">
          Choose one of the 14 specialized career tracks from the dropdown above to generate your customized 4-phase learning milestones, tools, and interview preparation plan.
        </p>
      </div>
    `;
    return;
  }

  const data = careerRoadmapsDatabase[target];

  // Render comprehensive roadmap view
  container.innerHTML = `
    <!-- Career Overview Banner -->
    <div style="background:linear-gradient(135deg, rgba(37,99,235,0.12), rgba(99,102,241,0.12)); border:1px solid rgba(99,102,241,0.3); border-radius:18px; padding:1.75rem; margin-bottom:1.75rem;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem; margin-bottom:1rem;">
        <div>
          <span style="font-size:0.8rem; font-weight:700; color:var(--accent-blue); text-transform:uppercase; letter-spacing:0.05em;">Generated Roadmap</span>
          <h2 style="font-size:1.6rem; color:var(--text-primary); margin:0.25rem 0 0.5rem 0;">${data.icon} ${data.title}</h2>
          <div style="display:flex; gap:1rem; flex-wrap:wrap; font-size:0.88rem; color:var(--text-secondary);">
            <span><i class="fa-solid fa-sack-dollar" style="color:#10b981;"></i> <strong>Avg Package:</strong> ${data.ctc}</span>
            <span><i class="fa-solid fa-calendar-check" style="color:#6366f1;"></i> <strong>Timeline:</strong> ${data.duration}</span>
            <span><i class="fa-solid fa-fire" style="color:#f59e0b;"></i> <strong>Status:</strong> ${data.demand}</span>
          </div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="triggerConfetti(); alert('🚀 Full ${data.title} Syllabus & Study Kit downloaded to your profile!')">
          <i class="fa-solid fa-download"></i> Download PDF Roadmap
        </button>
      </div>

      <!-- Tools Badges -->
      <div style="padding-top:1rem; border-top:1px solid rgba(255,255,255,0.08); display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
        <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">Core Stack:</span>
        ${data.tools.map(t => `<span style="font-size:0.75rem; font-weight:700; padding:0.25rem 0.65rem; border-radius:99px; background:var(--bg-tertiary); color:var(--text-primary); border:1px solid var(--border-color);">${t}</span>`).join('')}
      </div>
    </div>

    <!-- 4 Step Learning Phases Timeline -->
    <div style="display:flex; flex-direction:column; gap:1.25rem; margin-bottom:1.75rem;">
      ${data.phases.map((phase, idx) => `
        <div style="background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:16px; padding:1.4rem 1.65rem; position:relative; overflow:hidden; transition:all 0.3s ease; box-shadow:0 4px 15px rgba(0,0,0,0.1);">
          <div style="position:absolute; top:0; left:0; width:4px; height:100%; background:linear-gradient(180deg, #2563eb, #6366f1);"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; flex-wrap:wrap; gap:0.5rem;">
            <div style="display:flex; align-items:center; gap:0.65rem;">
              <span style="font-size:0.78rem; font-weight:800; padding:0.2rem 0.6rem; border-radius:99px; background:rgba(37,99,235,0.15); color:#60a5fa;">${phase.num}</span>
              <h4 style="font-size:1.15rem; font-weight:700; color:var(--text-primary); margin:0;">${phase.title}</h4>
            </div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);"><i class="fa-regular fa-clock"></i> ${phase.weeks}</span>
          </div>
          <p style="color:var(--text-secondary); font-size:0.92rem; line-height:1.55; margin:0;">${phase.desc}</p>
        </div>
      `).join('')}
    </div>

    <!-- Capstone Milestone Box -->
    <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); border-radius:16px; padding:1.35rem 1.65rem; display:flex; align-items:center; gap:1.25rem; flex-wrap:wrap;">
      <div style="width:48px; height:48px; border-radius:12px; background:linear-gradient(135deg, #10b981, #059669); display:flex; align-items:center; justify-content:center; color:#fff; font-size:1.4rem; flex-shrink:0;">
        <i class="fa-solid fa-trophy"></i>
      </div>
      <div style="flex:1; min-width:260px;">
        <span style="font-size:0.75rem; font-weight:800; text-transform:uppercase; color:#10b981; letter-spacing:0.05em;">Placement Capstone Project</span>
        <h4 style="font-size:1.05rem; color:var(--text-primary); margin:0.15rem 0 0.2rem 0;">${data.capstone}</h4>
        <span style="font-size:0.82rem; color:var(--text-secondary);">Verified by InfySkill technical mentors for resume placement readiness.</span>
      </div>
    </div>
  `;
}


function analyzeResumeATS() {
  const text = document.getElementById('atsResumeText').value;
  if (!text || text.length < 15) {
    alert("Please paste your resume text to audit.");
    return;
  }

  document.getElementById('atsScoreValue').innerText = "88 / 100";
  document.getElementById('atsFeedbackDetails').innerHTML = `
    <p><strong style="color:var(--accent-emerald);">Matches Found:</strong> Python, React, AWS, Docker.</p>
    <p><strong style="color:var(--accent-amber);">Tips:</strong> Add 2 quantified achievements to increase score to 95+.</p>
  `;
}

function calculatePlacementProb() {
  const cgpa = parseFloat(document.getElementById('predCgpa').value) || 8.6;
  const xp = parseInt(document.getElementById('predCodeXp').value) || 2450;
  const odds = Math.min(99.4, (cgpa * 6.5) + (xp / 60));

  document.getElementById('predProbOutput').innerText = `${odds.toFixed(1)}%`;
}

function sendMentorMsg() {
  const input = document.getElementById('aiMentorInput');
  const text = input.value.trim();
  if (!text) return;

  const box = document.getElementById('aiMentorChatMsgBox');
  box.innerHTML += `<div style="background:var(--gradient-primary); color:#fff; padding:0.6rem 1rem; border-radius:var(--radius-md); margin-left:auto; max-width:80%; font-size:0.85rem;">${text}</div>`;
  input.value = '';

  setTimeout(() => {
    box.innerHTML += `<div class="chat-bubble-bot">That's an excellent technical question! For InfySkill placement preparation, focus on writing clean, modular code and understanding time complexity.</div>`;
    box.scrollTop = box.scrollHeight;
  }, 600);
}

function handleMentorChatEnter(e) {
  if (e.key === 'Enter') sendMentorMsg();
}

// --- CODING PLAYGROUND INTERPRETER ---
function setPlaygroundLang(lang) {
  appState.playgroundLang = lang;
  document.getElementById('currentLangLabel').innerText = `Language: ${lang.toUpperCase()}`;

  const editor = document.getElementById('playgroundCodeInput');
  const iframe = document.getElementById('webLiveIframe');
  const consoleBox = document.getElementById('consoleOutputBox');

  if (lang === 'web') {
    editor.value = appState.webCode;
    iframe.style.display = 'block';
    consoleBox.style.display = 'none';
  } else {
    iframe.style.display = 'none';
    consoleBox.style.display = 'block';
    if (lang === 'python') editor.value = appState.pythonCode;
    else if (lang === 'java') editor.value = appState.javaCode;
    else if (lang === 'sql') editor.value = appState.sqlCode;
  }
}

function initPlaygroundCode() {
  const editor = document.getElementById('playgroundCodeInput');
  if (editor) editor.value = appState.webCode;
}

function runPlaygroundCode() {
  const editor = document.getElementById('playgroundCodeInput');
  const code = editor.value;

  if (appState.playgroundLang === 'web') {
    document.getElementById('webLiveIframe').srcdoc = code;
  } else {
    const consoleBox = document.getElementById('consoleOutputBox');
    consoleBox.innerText = `[Running ${appState.playgroundLang.toUpperCase()} Script...]\n`;
    setTimeout(() => {
      if (appState.playgroundLang === 'python') {
        consoleBox.innerText += `Candidate Placement Readiness: 94.8%\nTarget Companies: Amazon, Google, TCS, Microsoft\nExecution Finished (0 errors).`;
      } else if (appState.playgroundLang === 'java') {
        consoleBox.innerText += `InfySkill Java Enterprise Sandbox Initialized...\nStatus: Microservices Candidate Round 1 Ready.`;
      } else if (appState.playgroundLang === 'sql') {
        consoleBox.innerText += `+------------+--------------+----------+----------------+\n| student_id | name         | skill_xp | placement_odds |\n+------------+--------------+----------+----------------+\n| INF-101    | Alex Morgan  | 2450     | 94.2%          |\n+------------+--------------+----------+----------------+`;
      }
      triggerConfetti();
    }, 300);
  }
}

function clearPlaygroundConsole() {
  document.getElementById('consoleOutputBox').innerText = 'Console cleared.';
}

// --- LIVE RESUME BUILDER ---
function updateResumePreview() {
  const name = document.getElementById('resName')?.value || appState.user.name;
  const title = document.getElementById('resTitle')?.value || 'Senior Full-Stack & AI Engineer';
  const contact = document.getElementById('resContact')?.value || `${appState.user.email} | ${appState.user.phone}`;
  const summary = document.getElementById('resSummary')?.value || '';
  const skills = document.getElementById('resSkills')?.value || '';
  const exp = document.getElementById('resExp')?.value || '';

  if (document.getElementById('prevName')) document.getElementById('prevName').innerText = name;
  if (document.getElementById('prevTitle')) document.getElementById('prevTitle').innerText = title;
  if (document.getElementById('prevContact')) document.getElementById('prevContact').innerText = contact;
  if (document.getElementById('prevSummary')) document.getElementById('prevSummary').innerText = summary;
  if (document.getElementById('prevSkills')) document.getElementById('prevSkills').innerText = skills;
  if (document.getElementById('prevExp')) document.getElementById('prevExp').innerText = exp;
}

function printResume() {
  window.print();
}

// --- DEVELOPER PORTFOLIO BUILDER ENGINE ---
function updatePortfolioPreview() {
  const name = document.getElementById('portName')?.value || 'Alex Morgan';
  const tagline = document.getElementById('portTagline')?.value || 'Full-Stack Developer & AI Systems Specialist';
  const bio = document.getElementById('portBio')?.value || '';
  const skillsStr = document.getElementById('portSkills')?.value || 'React, TypeScript, Python, FastAPI, Docker, PyTorch';
  const github = document.getElementById('portGithub')?.value || 'https://github.com';
  const linkedin = document.getElementById('portLinkedin')?.value || 'https://linkedin.com';
  const p1Title = document.getElementById('portProj1Title')?.value || 'Featured Project #1';
  const p1Desc = document.getElementById('portProj1Desc')?.value || '';
  const p2Title = document.getElementById('portProj2Title')?.value || 'Featured Project #2';
  const p2Desc = document.getElementById('portProj2Desc')?.value || '';

  if (document.getElementById('prevPortName')) document.getElementById('prevPortName').innerText = name;
  if (document.getElementById('prevPortTagline')) document.getElementById('prevPortTagline').innerText = tagline;
  if (document.getElementById('prevPortBio')) document.getElementById('prevPortBio').innerText = bio;
  if (document.getElementById('prevPortP1Title')) document.getElementById('prevPortP1Title').innerText = p1Title;
  if (document.getElementById('prevPortP1Desc')) document.getElementById('prevPortP1Desc').innerText = p1Desc;
  if (document.getElementById('prevPortP2Title')) document.getElementById('prevPortP2Title').innerText = p2Title;
  if (document.getElementById('prevPortP2Desc')) document.getElementById('prevPortP2Desc').innerText = p2Desc;

  if (document.getElementById('prevPortGithubBtn')) document.getElementById('prevPortGithubBtn').href = github;
  if (document.getElementById('prevPortLinkedinBtn')) document.getElementById('prevPortLinkedinBtn').href = linkedin;

  const skillsContainer = document.getElementById('prevPortSkillsContainer');
  if (skillsContainer) {
    const badges = ['badge-blue', 'badge-emerald', 'badge-amber', 'badge-blue'];
    skillsContainer.innerHTML = skillsStr.split(',').map((s, idx) => {
      const trimmed = s.trim();
      if (!trimmed) return '';
      const bClass = badges[idx % badges.length];
      return `<span class="badge ${bClass}">${trimmed}</span>`;
    }).join('');
  }
}

function exportPortfolioHTML() {
  const name = document.getElementById('portName')?.value || 'Developer';
  const tagline = document.getElementById('portTagline')?.value || 'Full-Stack Engineer';
  const bio = document.getElementById('portBio')?.value || '';
  const skills = document.getElementById('portSkills')?.value || '';

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} - Portfolio</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 40px 20px; display: flex; justify-content: center; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 20px; max-width: 650px; width: 100%; padding: 35px; box-shadow: 0 20px 40px rgba(0,0,0,0.5); text-align: center; }
    h1 { margin: 10px 0 5px 0; color: #38bdf8; }
    p { color: #94a3b8; line-height: 1.6; }
    .pills { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 20px 0; }
    .pill { background: #2563eb; color: #fff; padding: 6px 14px; border-radius: 99px; font-size: 13px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <div style="font-size: 50px;">👨‍💻</div>
    <h1>${name}</h1>
    <h3 style="color: #60a5fa; margin-top: 0;">${tagline}</h3>
    <p>${bio}</p>
    <div class="pills">${skills.split(',').map(s => `<span class="pill">${s.trim()}</span>`).join('')}</div>
  </div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${name.toLowerCase().replace(/\s+/g, '_')}_portfolio.html`;
  a.click();
  triggerConfetti();
  alert(`✨ Portfolio HTML template for ${name} downloaded successfully!`);
}

// --- JOB PORTAL FILTER & APPLICATION ENGINE ---
function filterJobs(category, btnEl) {
  document.querySelectorAll('#view-jobs .webinar-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  const cards = document.querySelectorAll('#jobsGridContainer .webinar-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-jobcat') || '';
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function openJobApplyModal(roleTitle, companyName) {
  triggerConfetti();
  alert(`🎉 Application Submitted Successfully!\n\nRole: ${roleTitle}\nCompany: ${companyName}\nCandidate: ${appState.user.name}\nEmail: ${appState.user.email}\nStatus: Fast-Track ATS Evaluated & Sent to Hiring Manager!`);
}

// --- DIRECT CONTACT FORM SUBMISSION HANDLER ---
function submitContactForm(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('contactName')?.value.trim() || 'Inquirer';
  const email = document.getElementById('contactEmail')?.value.trim() || 'student@example.com';
  const phone = document.getElementById('contactPhone')?.value.trim() || '+91 9080087187';
  const track = document.getElementById('contactTrack')?.value || 'Technical Training Track';

  triggerConfetti();
  alert(`✅ Thank You, ${name}!\n\nYour inquiry for "${track}" has been registered successfully.\nOur admissions & career counselors will connect with you at ${phone} / ${email} shortly.`);
  
  // Clear inputs
  if (document.getElementById('contactName')) document.getElementById('contactName').value = '';
  if (document.getElementById('contactEmail')) document.getElementById('contactEmail').value = '';
  if (document.getElementById('contactPhone')) document.getElementById('contactPhone').value = '';
  if (document.getElementById('contactMessage')) document.getElementById('contactMessage').value = '';
}

// --- COMPLETE CAMPUS PHOTO ARCHIVE DATA (EXTENSIBLE FOR ALL NEW PHOTOS) ---
const fullCampusGallery = [
  {
    id: 1,
    src: 'campus_batch_blue.png',
    category: 'batch',
    categoryName: 'Mega Batch',
    badge: '<i class="fa-solid fa-users"></i> 100+ Certified',
    badgeClass: 'badge-blue',
    institution: 'Andhra Pradesh Engineering Campus',
    title: 'Fullstack & DSA Campus Mega-Bootcamp',
    desc: '100+ engineering students completing an intensive on-campus Python Fullstack & Placement Preparation accelerator.',
    date: '2024 Batch'
  },
  {
    id: 2,
    src: 'vignan_auditorium_batch.png',
    category: 'batch',
    categoryName: 'Mega Batch',
    badge: '<i class="fa-solid fa-venus"></i> 150+ Women in Tech',
    badgeClass: 'badge-pink',
    institution: 'VIGNAN Institute of Engineering for Women',
    title: 'VIGNAN Women in Tech Mega-Batch',
    desc: '150+ students & faculty at VIGNAN Institute of Engineering for Women International Workshop.',
    date: '2024 Batch'
  },
  {
    id: 3,
    src: 'mou_signing_ceremony.png',
    category: 'ceremony',
    categoryName: 'MoU & Partnership',
    badge: '<i class="fa-solid fa-handshake"></i> Official MoU Signing',
    badgeClass: 'badge-amber',
    institution: 'Engineering College Boardroom',
    title: 'Institutional MoU & Academic Partnership',
    desc: 'Formal MoU execution with College Principal & leadership for long-term campus training and placement hiring.',
    date: 'MoU Partner'
  },
  {
    id: 4,
    src: 'vignan_keynote_presentation.png',
    category: 'keynote',
    categoryName: 'Keynotes & Talks',
    badge: '<i class="fa-solid fa-bullhorn"></i> Keynote Stage',
    badgeClass: 'badge-blue',
    institution: 'VIGNAN Central Auditorium',
    title: 'Tech Acceleration Keynote Presentation',
    desc: 'InfySkill founder delivering keynote on AI readiness, career acceleration, and hiring trends to a full auditorium.',
    date: 'Keynote 2024'
  },
  {
    id: 5,
    src: 'vignan_keynote_stage.png',
    category: 'keynote',
    categoryName: 'Keynotes & Talks',
    badge: '<i class="fa-solid fa-microphone-lines"></i> VIGNAN Stage',
    badgeClass: 'badge-pink',
    institution: 'VIGNAN Auditorium',
    title: 'Data Science & AI Keynote Masterclass',
    desc: 'Interactive masterclass at VIGNAN Institute for Women International Conference with faculty and students.',
    date: 'Conference 2024'
  },
  {
    id: 6,
    src: 'lab_nsrit_projector.png',
    category: 'lab',
    categoryName: 'Coding Labs',
    badge: '<i class="fa-solid fa-code"></i> NSRIT Campus Lab',
    badgeClass: 'badge-emerald',
    institution: 'NSRIT High-Tech Lab Center',
    title: 'Live VS Code Lab & Projector Practice',
    desc: 'Fullstack coding session with live code projection and terminal execution at NSRIT Campus Center.',
    date: 'Hands-on Lab'
  },
  {
    id: 7,
    src: 'certificate_ceremony_faculty.png',
    category: 'ceremony',
    categoryName: 'Convocation',
    badge: '<i class="fa-solid fa-award"></i> Certificate Convocation',
    badgeClass: 'badge-amber',
    institution: 'College Auditorium Stage',
    title: 'Official Certificate Distribution Ceremony',
    desc: 'College Principal, department HODs, and InfySkill trainers awarding verified course credentials to top performers.',
    date: 'Graduation 2024'
  },
  {
    id: 8,
    src: 'classroom_live_training.png',
    category: 'keynote',
    categoryName: 'Smart Classroom',
    badge: '<i class="fa-solid fa-chalkboard-user"></i> Smart Classroom',
    badgeClass: 'badge-blue',
    institution: 'Smart Tech Lecture Hall',
    title: 'Interactive Algorithm & Logic Sessions',
    desc: 'Live projector teaching breaking down complex DSA sorting techniques and time complexity for engineers.',
    date: 'Classroom'
  },
  {
    id: 9,
    src: 'mega_lab_instructor_session.png',
    category: 'lab',
    categoryName: 'Coding Labs',
    badge: '<i class="fa-solid fa-headset"></i> Mega Lab Center',
    badgeClass: 'badge-emerald',
    institution: '100-Workstation Computer Center',
    title: 'Mega Lab Live Coding Masterclass',
    desc: 'Lead mentor conducting interactive real-time coding sessions with terminal workstations and instant debug review.',
    date: 'Mega Lab'
  },
  {
    id: 10,
    src: 'computer_lab_hands_on.png',
    category: 'lab',
    categoryName: 'Coding Labs',
    badge: '<i class="fa-solid fa-laptop-code"></i> 1-on-1 Lab Review',
    badgeClass: 'badge-emerald',
    institution: 'High-Performance Campus Lab',
    title: 'High-Performance Computer Lab Mentorship',
    desc: 'Students writing production code with individual terminal guidance from InfySkill mentors.',
    date: 'Mentorship Lab'
  },
  {
    id: 11,
    src: 'campus_batch_purple.png',
    category: 'batch',
    categoryName: 'Mega Batch',
    badge: '<i class="fa-solid fa-graduation-cap"></i> Aditya Degree College',
    badgeClass: 'badge-pink',
    institution: 'Aditya Women\'s Degree College',
    title: 'Aditya Degree College Bootcamp Batch',
    desc: 'Empowering degree students with foundational web design, programming, and placement skills.',
    date: '2024 Batch'
  },
  {
    id: 12,
    src: 'lecture_hall_live_coding.png',
    category: 'keynote',
    categoryName: 'Keynotes & Talks',
    badge: '<i class="fa-solid fa-tv"></i> Lecture Hall',
    badgeClass: 'badge-blue',
    institution: 'Main Campus Hall',
    title: 'Smart Lecture Hall Coding Sessions',
    desc: 'Engaging walkthrough on OOP concepts, data structures, and clean coding practices for engineers.',
    date: 'Lecture Session'
  },
  {
    id: 13,
    src: 'trainer_leadership_team.png',
    category: 'ceremony',
    categoryName: 'Faculty & Mentors',
    badge: '<i class="fa-solid fa-user-tie"></i> Faculty Leads',
    badgeClass: 'badge-amber',
    institution: 'InfySkill Mentorship Board',
    title: 'Core Training & Mentorship Leads',
    desc: 'Passionate educators driving hands-on technical curriculum and corporate placement readiness.',
    date: 'Leadership'
  }
];

// 10 Featured Photos for the Home Page Filmstrip
const campusGalleryData = fullCampusGallery.slice(0, 10);

let currentCampusIndex = 0;
let campusAutoplayTimer = null;

// --- HOME FILMSTRIP INITIALIZATION (10 PHOTOS) ---
function initCampusFilmstrip() {
  const track = document.getElementById('filmstripTrack');
  const dotsContainer = document.getElementById('spotlightDots');
  if (!track) return;

  track.innerHTML = '';
  if (dotsContainer) dotsContainer.innerHTML = '';

  campusGalleryData.forEach((item, idx) => {
    // Thumbnail card with glowing borders
    const thumb = document.createElement('div');
    thumb.className = `filmstrip-thumb-item ${idx === 0 ? 'active' : ''}`;
    thumb.id = `campusThumb${idx}`;
    thumb.onclick = () => {
      selectCampusSlide(idx, true);
    };
    thumb.innerHTML = `
      <img src="${item.src}" alt="${item.title}" class="filmstrip-thumb-img" loading="lazy">
      <div class="thumb-glow-border"></div>
      <div class="thumb-mini-badge">${idx + 1}</div>
    `;
    track.appendChild(thumb);

    // Mini dot
    if (dotsContainer) {
      const dot = document.createElement('div');
      dot.className = `spotlight-dot ${idx === 0 ? 'active' : ''}`;
      dot.id = `spotlightDot${idx}`;
      dot.onclick = (e) => {
        e.stopPropagation();
        selectCampusSlide(idx, true);
      };
      dotsContainer.appendChild(dot);
    }
  });

  // 11th Tile: Space-Saving Interactive "View More" card directly inside the filmstrip reel!
  const moreCard = document.createElement('div');
  moreCard.className = 'filmstrip-thumb-item filmstrip-more-tile';
  moreCard.onclick = () => switchTab('gallery');
  moreCard.title = 'View More Moments in Campus Gallery';
  moreCard.innerHTML = `
    <div class="more-tile-inner">
      <div class="more-tile-icon-wrap"><i class="fa-solid fa-images"></i></div>
      <span class="more-tile-title">View More</span>
    </div>
  `;
  track.appendChild(moreCard);

  selectCampusSlide(0, false);

  // Auto-scroll starts ONLY when user scrolls into the section and lightbox is NOT active
  const reelSection = document.querySelector('.campus-moments-section') || document.getElementById('campusReelContainer');
  if (reelSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isCampusReelInView = entry.isIntersecting;
        if (isCampusReelInView && !isCampusLightboxActive) {
          startCampusAutoplay();
        } else {
          stopCampusAutoplay();
        }
      });
    }, { threshold: 0.15 });
    observer.observe(reelSection);
  }
}

let isCampusLightboxActive = false;
let isCampusReelInView = false;

function selectCampusSlide(index, manualUserAction = false) {
  if (index < 0) index = campusGalleryData.length - 1;
  if (index >= campusGalleryData.length) index = 0;
  currentCampusIndex = index;

  const item = campusGalleryData[index];
  const imgEl = document.getElementById('spotlightImg');
  const titleEl = document.getElementById('spotlightTitle');
  const descEl = document.getElementById('spotlightDesc');
  const badgeEl = document.getElementById('spotlightBadge');
  const counterEl = document.getElementById('spotlightCounter');
  const progressBar = document.getElementById('filmstripProgressBar');

  // Spotlight Image cross-fade & zoom animation
  if (imgEl) {
    imgEl.style.opacity = '0.35';
    imgEl.style.transform = 'scale(0.98)';
    setTimeout(() => {
      imgEl.src = item.src;
      imgEl.style.opacity = '1';
      imgEl.style.transform = 'scale(1)';
    }, 120);
  }

  // Meta update
  if (titleEl) titleEl.innerText = item.title;
  if (descEl) descEl.innerText = item.desc;
  if (counterEl) counterEl.innerText = `${index + 1} / ${campusGalleryData.length}`;
  if (badgeEl) {
    badgeEl.className = `campus-badge ${item.badgeClass}`;
    badgeEl.innerHTML = item.badge;
  }

  // Update Filmstrip thumbnails active state & scroll ONLY the filmstrip track wrapper
  const trackWrapper = document.getElementById('filmstripTrackWrapper');
  document.querySelectorAll('.filmstrip-thumb-item').forEach((th, idx) => {
    if (idx === index) {
      th.classList.add('active');
      if (trackWrapper) {
        const scrollLeftPos = th.offsetLeft - (trackWrapper.clientWidth / 2) + (th.clientWidth / 2);
        trackWrapper.scrollTo({ left: Math.max(0, scrollLeftPos), behavior: 'smooth' });
      }
    } else {
      th.classList.remove('active');
    }
  });

  // Update mini dots
  document.querySelectorAll('.spotlight-dot').forEach((dot, idx) => {
    if (idx === index) dot.classList.add('active');
    else dot.classList.remove('active');
  });

  // Update progress bar percentage
  if (progressBar) {
    const percent = ((index + 1) / campusGalleryData.length) * 100;
    progressBar.style.width = `${percent}%`;
  }
}

function nextCampusSlide() {
  selectCampusSlide(currentCampusIndex + 1, true);
  restartCampusAutoplay();
}

function prevCampusSlide() {
  selectCampusSlide(currentCampusIndex - 1, true);
  restartCampusAutoplay();
}

function startCampusAutoplay() {
  if (isCampusLightboxActive) return; // Do not auto-scroll while viewing photo enlarged
  if (campusAutoplayTimer) clearInterval(campusAutoplayTimer);
  campusAutoplayTimer = setInterval(() => {
    if (!isCampusLightboxActive) {
      selectCampusSlide(currentCampusIndex + 1, false);
    }
  }, 3200);
}

function stopCampusAutoplay() {
  if (campusAutoplayTimer) {
    clearInterval(campusAutoplayTimer);
    campusAutoplayTimer = null;
  }
}

function restartCampusAutoplay() {
  if (!isCampusLightboxActive) {
    startCampusAutoplay();
  }
}

function openCampusActiveLightbox() {
  const item = campusGalleryData[currentCampusIndex];
  if (item) {
    openCampusLightbox(item.src, item.title, item.desc);
  }
}

// --- DEDICATED FULL CAMPUS GALLERY ENGINE (CLEAN & CLUTTER-FREE SHOWCASE) ---
function initFullGallery() {
  const grid = document.getElementById('fullGalleryGrid');
  if (!grid) return;

  grid.innerHTML = '';
  fullCampusGallery.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'clean-gallery-card';
    card.onclick = () => openCampusLightbox(item.src, item.title, `${item.institution} • ${item.desc}`);
    
    card.innerHTML = `
      <div class="clean-gallery-img-wrap">
        <img src="${item.src}" alt="${item.title}" class="clean-gallery-img" loading="lazy">
        <div class="clean-gallery-tag ${item.badgeClass}">${item.badge}</div>
        <div class="clean-gallery-hover-overlay">
          <span class="clean-gallery-zoom-icon"><i class="fa-solid fa-maximize"></i></span>
          <span class="clean-gallery-hover-text">View HD</span>
        </div>
      </div>
      <div class="clean-gallery-info">
        <div class="clean-gallery-inst"><i class="fa-solid fa-building-columns"></i> ${item.institution}</div>
        <h3 class="clean-gallery-title">${item.title}</h3>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Lightbox modal helpers
function openCampusLightbox(src, title, desc) {
  isCampusLightboxActive = true;
  stopCampusAutoplay(); // STOP AUTO-SCROLLING IMMEDIATELY WHILE USER VIEWS ENLARGED PHOTO

  const imgEl = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const descEl = document.getElementById('lightboxDesc');
  
  if (imgEl) imgEl.src = src;
  if (titleEl) titleEl.innerText = title;
  if (descEl) descEl.innerText = desc;

  openModal('campusLightboxModal');
}

function closeCampusLightbox(e) {
  if (e && e.target && e.target.id === 'campusLightboxModal') {
    closeModal('campusLightboxModal');
  }
}

// --- GAMIFICATION REWARDS & CONFETTI ---
function redeemPerk(perk, cost) {
  if (appState.user.coins >= cost) {
    appState.user.coins -= cost;
    document.getElementById('coinCount').innerText = appState.user.coins;
    triggerConfetti();
    alert(`🎉 Successfully redeemed: ${perk}! Voucher code generated.`);
  } else {
    alert(`Insufficient Skill Coins. You need ${cost} coins.`);
  }
}

// --- FLASHCARD FLIP ---
function flipCard(cardEl) {
  cardEl.classList.toggle('flipped');
}

// --- AI PROJECT IDEA GENERATOR ---
function generateProjectIdea() {
  const ideas = [
    "🚀 Autonomous RAG Customer Support Agent with Vector Embeddings & FastAPI",
    "🛡️ Blockchain-based Smart Contract Certificate Verification Portal",
    "📊 Real-time AI Resume ATS Matcher & Keyword Gap Analyzer",
    "📱 Multi-tenant E-Commerce Microservices Engine with Docker & Kubernetes"
  ];
  const choice = ideas[Math.floor(Math.random() * ideas.length)];
  alert(`💡 Generated Project Idea:\n\n${choice}`);
}

// --- AI MOCK INTERVIEW SIMULATOR WITH VOICE SPEECH ---
function startAIMockInterview() {
  openModal('mockInterviewModal');
  const questionText = `Welcome ${appState.user.name} to your InfySkill AI Technical Interview. Question 1: Explain the difference between Process and Thread in Operating Systems and how GIL works in Python.`;
  
  document.getElementById('mockQuestionLabel').innerText = questionText;

  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(questionText);
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  }
}

function submitMockAnswer() {
  const ans = document.getElementById('mockAnswerInput').value;
  if (!ans) {
    alert("Please type or speak your response!");
    return;
  }

  document.getElementById('mockFeedbackBox').innerHTML = `
    <div style="color:var(--accent-emerald); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Score: 92/100</div>
    <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.3rem;">Great technical clarity! You correctly identified memory isolation in processes vs shared memory threads.</p>
  `;
  triggerConfetti();
}

// --- FLOATING CHATBOT WIDGET & SKILLNESTRA AI ENGINE ---
function toggleChatbot() {
  const panel = document.getElementById('chatbotPanel');
  if (panel) {
    panel.classList.toggle('active');
    if (panel.classList.contains('active')) {
      const input = document.getElementById('chatbotInput');
      if (input) input.focus();
    }
  }
}

function askQuickQuestion(topic) {
  const questions = {
    skillcoins: "How do SkillCoins work & how to earn them?",
    mentor: "How can I connect with expert student mentors?",
    premium: "What are the Premium placement perks?",
    courses: "Which course should I start with?",
    placements: "How does InfySkill prepare students for IT jobs?",
    telugu: "Tell me about Telugu regional programming tracks",
    cert: "How does certificate verification work?"
  };

  const questionText = questions[topic] || "Tell me about InfySkill features";
  processChatbotMessage(questionText, topic);
}

function sendChatbotMsg() {
  const input = document.getElementById('chatbotInput');
  const text = input.value.trim();
  if (!text) return;
  
  input.value = '';
  processChatbotMessage(text);
}

function processChatbotMessage(text, topicKey = null) {
  const msgList = document.getElementById('chatbotMsgList');
  if (!msgList) return;

  // Append user message
  msgList.innerHTML += `
    <div class="chat-row user">
      <div class="chat-mini-avatar" style="background:var(--accent-blue);">👤</div>
      <div class="chat-bubble-user">
        ${text}
        <span class="chat-timestamp">Just now</span>
      </div>
    </div>
  `;
  msgList.scrollTop = msgList.scrollHeight;

  // Show typing indicator
  const typingId = 'typing_' + Date.now();
  msgList.innerHTML += `
    <div class="chat-row" id="${typingId}">
      <div class="chat-mini-avatar">🤖</div>
      <div class="chat-bubble-bot" style="color:var(--text-muted); font-style:italic;">
        <i class="fa-solid fa-spinner fa-spin" style="margin-right:6px; color:var(--accent-blue);"></i> SkillNestra AI is thinking...
      </div>
    </div>
  `;
  msgList.scrollTop = msgList.scrollHeight;

  setTimeout(() => {
    // Remove typing indicator
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();

    const lower = text.toLowerCase();
    let replyHtml = '';

    if (topicKey === 'skillcoins' || lower.includes('coin') || lower.includes('reward')) {
      replyHtml = `
        🪙 <strong>SkillCoins Gamification System</strong>:<br><br>
        • Earn <strong>50 SkillCoins</strong> for every daily coding challenge in the Playground.<br>
        • Earn <strong>100 SkillCoins</strong> for completing AI Voice Mock Interviews.<br>
        • Earn <strong>250 SkillCoins</strong> for finishing course capstones!<br><br>
        🎁 <strong>Redeem Perks</strong> on the Leaderboard tab for Senior Mock Interviews, Resume Reviews, and Course Vouchers!
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="switchTab('gamify'); toggleChatbot();"><i class="fa-solid fa-trophy"></i> Open Leaderboard & Rewards</button>
        </div>
      `;
    } else if (topicKey === 'mentor' || lower.includes('mentor') || lower.includes('guidance')) {
      replyHtml = `
        🎓 <strong>Expert Mentorship & 1-on-1 Guidance</strong>:<br><br>
        InfySkill connects you with experienced engineers & senior peer mentors:<br>
        1. <strong>Live Project Reviews</strong>: Submit code in the Playground for feedback.<br>
        2. <strong>Weekly Live Q&A</strong>: Solve complex technical doubts in live breakout sessions.<br>
        3. <strong>Interview Coaching</strong>: Practice simulated voice technical interviews!
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="startAIMockInterview(); toggleChatbot();"><i class="fa-solid fa-microphone"></i> Start AI Voice Interview</button>
        </div>
      `;
    } else if (topicKey === 'premium' || lower.includes('premium') || lower.includes('price')) {
      replyHtml = `
        👑 <strong>InfySkill Premium Placement Perks</strong>:<br><br>
        • <strong>Direct Hiring Match</strong>: Fast-tracked candidate profile sent to 25+ partner companies (TCS, Infosys, Wipro, Accenture, etc.).<br>
        • <strong>Unlimited AI Career Tools</strong>: ATS Resume Scanner & Voice Interview Simulator.<br>
        • <strong>All 26 Courses Unlocked</strong> with lifetime updates.<br>
        • <strong>Official QR Verified Certificates</strong> (ISO, DPIIT, MCA & AICTE recognized).
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="switchTab('placement'); toggleChatbot();"><i class="fa-solid fa-briefcase"></i> View Placement Hub</button>
        </div>
      `;
    } else if (topicKey === 'courses' || lower.includes('course') || lower.includes('python') || lower.includes('java')) {
      replyHtml = `
        📚 <strong>Recommended Learning Tracks</strong>:<br><br>
        • <strong>Foundations</strong>: Python Programming & Java Programming (English & Telugu).<br>
        • <strong>AI & Data</strong>: Machine Learning Using Python, Data Science, and IoT.<br>
        • <strong>Web Development</strong>: Full-Stack Web Development (HTML, CSS, JS, React).<br>
        • <strong>Engineering Tracks</strong>: Electric Vehicles (EV), VLSI, and AutoCAD.<br><br>
        All 26 courses feature structured curriculum and real-world project portfolios!
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="switchTab('courses'); toggleChatbot();"><i class="fa-solid fa-graduation-cap"></i> Explore All 26 Courses</button>
        </div>
      `;
    } else if (topicKey === 'placements' || lower.includes('job') || lower.includes('placement') || lower.includes('resume')) {
      replyHtml = `
        💼 <strong>Job Readiness & Career Preparation</strong>:<br><br>
        InfySkill is dedicated to helping students land IT jobs before graduation:<br>
        • <strong>Live Interactive Resume Builder</strong>: Generate clean, ATS-compliant developer resumes.<br>
        • <strong>AI Technical Voice Interviewer</strong>: Realistic questions with instant scoring.<br>
        • <strong>Active Recruiter Job Board</strong>: Apply directly to campus & off-campus openings!
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="switchTab('placement'); toggleChatbot();"><i class="fa-solid fa-file-lines"></i> Open Resume Builder</button>
        </div>
      `;
    } else if (topicKey === 'telugu' || lower.includes('telugu')) {
      replyHtml = `
        🗣️ <strong>Regional Language Tracks (Telugu)</strong>:<br><br>
        Learn high-demand programming concepts in clear, easy-to-understand Telugu:<br>
        • 🐍 <strong>Python Programming (Telugu)</strong><br>
        • ☕ <strong>Java Programming (Telugu)</strong><br>
        • 🌐 <strong>HTML & CSS (Telugu)</strong><br>
        • ⚡ <strong>JavaScript (Telugu)</strong><br><br>
        Build solid conceptual confidence with zero language barrier!
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="switchTab('courses'); toggleChatbot();"><i class="fa-solid fa-language"></i> View Telugu Courses</button>
        </div>
      `;
    } else if (topicKey === 'cert' || lower.includes('cert') || lower.includes('verify')) {
      replyHtml = `
        📜 <strong>Official QR Credential Verification</strong>:<br><br>
        Every certificate issued by InfySkill EduTech features an authentic cryptographic QR code that recruiters can scan to verify candidate identity and grade!
        <div style="margin-top:0.8rem;">
          <button class="btn btn-sm btn-primary" onclick="generateQRCertificate(); toggleChatbot();"><i class="fa-solid fa-qrcode"></i> Test QR Verifier</button>
        </div>
      `;
    } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('support')) {
      replyHtml = `
        📞 <strong>InfySkill Support & Admissions</strong>:<br><br>
        • <strong>Phone</strong>: +91 9080087187 / +91 9347140822<br>
        • <strong>Email</strong>: infyskilledutech@gmail.com<br>
        • <strong>Location</strong>: Visakhapatnam, Andhra Pradesh
      `;
    } else {
      replyHtml = `
        I'm here to help you get the most out of InfySkill! You can explore our <strong>26 Industry Courses</strong>, practice code in the <strong>Live Playground</strong>, test your skills with <strong>AI Voice Interviews</strong>, or build your <strong>Placement Resume</strong>.
        <div style="margin-top:0.8rem; display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" onclick="switchTab('courses'); toggleChatbot();">Courses</button>
          <button class="btn btn-sm btn-secondary" onclick="switchTab('playground'); toggleChatbot();">Playground</button>
          <button class="btn btn-sm btn-secondary" onclick="switchTab('placement'); toggleChatbot();">Resume</button>
        </div>
      `;
    }

    msgList.innerHTML += `
      <div class="chat-row">
        <div class="chat-mini-avatar">🤖</div>
        <div class="chat-bubble-bot">
          ${replyHtml}
          <span class="chat-timestamp">Just now</span>
        </div>
      </div>
    `;
    msgList.scrollTop = msgList.scrollHeight;
  }, 400);
}


// --- MODALS HELPER & CONTROLLER ---
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    if (id === 'qrModal') {
      const input = document.getElementById('certInputId');
      if (input) {
        input.value = '';
        setTimeout(() => input.focus(), 150);
      }
      const resultBox = document.getElementById('certVerificationResultBox');
      if (resultBox) resultBox.style.display = 'none';
    }
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
  }

  // Stop AI Voice Speech Synthesis immediately when cross mark or close is clicked
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  // Resume campus carousel auto-scrolling when lightbox modal is closed
  if (id === 'campusLightboxModal') {
    isCampusLightboxActive = false;
    if (isCampusReelInView) {
      startCampusAutoplay();
    }
  }
}

function openCertVerifierModal() {
  openModal('qrModal');
}

// Close modal on clicking outside modal content or pressing Escape
document.addEventListener('click', (e) => {
  if (e.target && e.target.classList && e.target.classList.contains('modal-overlay')) {
    const modalId = e.target.id;
    e.target.classList.remove('active');
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (modalId === 'campusLightboxModal') {
      isCampusLightboxActive = false;
      if (isCampusReelInView) {
        startCampusAutoplay();
      }
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const activeLightbox = document.getElementById('campusLightboxModal');
    const wasLightboxActive = activeLightbox && activeLightbox.classList.contains('active');
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (wasLightboxActive) {
      isCampusLightboxActive = false;
      if (isCampusReelInView) {
        startCampusAutoplay();
      }
    }
  }
});

// --- CERTIFICATE VERIFICATION DATABASE & VERIFIER ENGINE ---
const certificatesDatabase = {
  "INF-2026-9080": {
    id: "INF-2026-9080",
    studentName: "Alex Morgan",
    courseTitle: "Python Full-Stack & Generative AI Engineering",
    issueDate: "June 14, 2026",
    grade: "A+ Distinction (96.4%)",
    status: "Active & Verified",
    blockchainHash: "0x89f4b7a2...c3d19080",
    accreditation: "ISO 9001:2015, DPIIT, MCA & AICTE Recognized"
  },
  "INF-2026-7742": {
    id: "INF-2026-7742",
    studentName: "Sarah Jenkins",
    courseTitle: "Machine Learning & Deep Learning with PyTorch",
    issueDate: "May 28, 2026",
    grade: "A+ Distinction (94.8%)",
    status: "Active & Verified",
    blockchainHash: "0x77e1c4a9...f4b27742",
    accreditation: "ISO 9001:2015, DPIIT, MCA & AICTE Recognized"
  },
  "INF-2025-4190": {
    id: "INF-2025-4190",
    studentName: "Rahul Sharma",
    courseTitle: "Enterprise Java & Distributed Microservices",
    issueDate: "November 10, 2025",
    grade: "A Grade (91.2%)",
    status: "Active & Verified",
    blockchainHash: "0x41a8d902...e1b54190",
    accreditation: "ISO 9001:2015, DPIIT, MCA & AICTE Recognized"
  }
};

function verifyCertificateById() {
  const inputEl = document.getElementById('certInputId');
  const certId = inputEl ? inputEl.value.trim().toUpperCase() : '';
  const resultBox = document.getElementById('certVerificationResultBox');

  if (!resultBox) return;

  if (!certId) {
    resultBox.style.display = 'block';
    resultBox.innerHTML = `
      <div style="background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); border-radius:14px; padding:1.25rem; text-align:center; color:#ef4444;">
        <i class="fa-solid fa-triangle-exclamation" style="font-size:1.8rem; margin-bottom:0.5rem;"></i>
        <h4 style="font-size:1.1rem; margin:0 0 0.25rem 0;">Please Enter a Certificate ID</h4>
        <p style="font-size:0.85rem; margin:0; color:var(--text-secondary);">Enter your credential ID (e.g. INF-2026-9080) to verify authenticity.</p>
      </div>
    `;
    return;
  }

  // Look up in database or dynamically verify valid format
  let record = certificatesDatabase[certId];

  // If not explicitly in dictionary but follows valid pattern INF-*
  if (!record && certId.startsWith('INF-') && certId.length >= 8) {
    const defaultStudent = document.getElementById('certStudentName')?.value || appState.user.name || "Candidate";
    const defaultCourse = document.getElementById('certCourseTitle')?.value || "Advanced Technology Certification";
    record = {
      id: certId,
      studentName: defaultStudent,
      courseTitle: defaultCourse,
      issueDate: "2026 Official Batch",
      grade: "A+ Distinction (95.0%)",
      status: "Active & Verified",
      blockchainHash: `0x${certId.replace(/[^A-Z0-9]/gi, '').toLowerCase()}...9080`,
      accreditation: "ISO 9001:2015, DPIIT, MCA & AICTE Recognized"
    };
  }

  if (record) {
    triggerConfetti();
    resultBox.style.display = 'block';
    resultBox.innerHTML = `
      <div style="background:var(--bg-secondary); border:1px solid rgba(16,185,129,0.35); border-radius:16px; padding:1.5rem; box-shadow:0 8px 25px rgba(0,0,0,0.15);">
        <!-- Top Status Row -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; padding-bottom:0.85rem; border-bottom:1px solid var(--border-color); flex-wrap:wrap; gap:0.5rem;">
          <span style="font-size:0.82rem; font-weight:800; color:#10b981; background:rgba(16,185,129,0.12); padding:0.3rem 0.75rem; border-radius:99px; display:inline-flex; align-items:center; gap:0.4rem;">
            <i class="fa-solid fa-circle-check"></i> OFFICIALLY VERIFIED
          </span>
          <span style="font-family:monospace; font-size:0.85rem; font-weight:700; color:var(--accent-blue);">
            ID: ${record.id}
          </span>
        </div>

        <div style="display:flex; gap:1.25rem; align-items:center; flex-wrap:wrap; margin-bottom:1.25rem;">
          <!-- QR Canvas -->
          <div style="width:110px; height:110px; background:#fff; padding:6px; border-radius:12px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 15px rgba(0,0,0,0.15); flex-shrink:0;">
            <canvas id="certQrCanvas" width="98" height="98"></canvas>
          </div>

          <!-- Credential Details -->
          <div style="flex:1; min-width:220px;">
            <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Recipient Student</span>
            <h3 style="font-size:1.3rem; color:var(--text-primary); margin:0.1rem 0 0.35rem 0;">${record.studentName}</h3>
            
            <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Certified Domain</span>
            <p style="font-size:0.95rem; font-weight:700; color:var(--accent-blue); margin:0.1rem 0 0.35rem 0;">${record.courseTitle}</p>

            <div style="display:flex; gap:0.85rem; flex-wrap:wrap; font-size:0.78rem; color:var(--text-secondary); margin-top:0.25rem;">
              <span><i class="fa-solid fa-calendar-days"></i> ${record.issueDate}</span>
              <span><i class="fa-solid fa-award" style="color:#10b981;"></i> ${record.grade}</span>
            </div>
          </div>
        </div>

        <div style="background:var(--bg-tertiary); padding:0.75rem 1rem; border-radius:10px; border:1px solid var(--border-color); font-size:0.78rem; color:var(--text-muted); margin-bottom:1.25rem;">
          <div><strong>Accreditation:</strong> ${record.accreditation}</div>
          <div style="font-family:monospace; margin-top:0.2rem;"><strong>Blockchain Hash:</strong> ${record.blockchainHash}</div>
        </div>

        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" style="flex:1;" onclick="shareLinkedInCert('${record.id}')">
            <i class="fa-brands fa-linkedin"></i> Share Credential
          </button>
          <button class="btn btn-secondary btn-sm" style="flex:1;" onclick="alert('Official PDF Certificate downloaded for ${record.id}!')">
            <i class="fa-solid fa-download"></i> Download PDF
          </button>
        </div>
      </div>
    `;

    setTimeout(() => {
      drawCertQR();
    }, 50);

  } else {
    resultBox.style.display = 'block';
    resultBox.innerHTML = `
      <div style="background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.25); border-radius:14px; padding:1.5rem; text-align:center; color:#ef4444;">
        <i class="fa-solid fa-circle-xmark" style="font-size:2.2rem; margin-bottom:0.6rem;"></i>
        <h4 style="font-size:1.15rem; margin:0 0 0.35rem 0; color:var(--text-primary);">Certificate ID Not Found</h4>
        <p style="font-size:0.88rem; margin:0 0 1rem 0; color:var(--text-secondary);">
          The ID "<strong>${certId}</strong>" is not registered in our national credential ledger. Please check for typos or try one of the sample IDs above.
        </p>
        <button class="btn btn-secondary btn-sm" onclick="setAndVerifyCertId('INF-2026-9080')">Try Sample: INF-2026-9080</button>
      </div>
    `;
  }
}

function setAndVerifyCertId(id) {
  const inputEl = document.getElementById('certInputId');
  if (inputEl) {
    inputEl.value = id;
    verifyCertificateById();
  }
}

function generateQRCertificate() {
  const name = document.getElementById('certStudentName')?.value || 'Alex Morgan';
  const course = document.getElementById('certCourseTitle')?.value || 'Python Fullstack & AI Engineering';
  const newId = `INF-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  certificatesDatabase[newId] = {
    id: newId,
    studentName: name,
    courseTitle: course,
    issueDate: "August 2026",
    grade: "A+ Distinction (98.0%)",
    status: "Active & Verified",
    blockchainHash: `0x${Math.random().toString(16).substring(2, 10)}...${newId.slice(-4)}`,
    accreditation: "ISO 9001:2015, DPIIT, MCA & AICTE Recognized Organization"
  };

  openModal('qrModal');
  setAndVerifyCertId(newId);
}

function drawCertQR() {
  const canvas = document.getElementById('certQrCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#0f172a";

  const cells = 14;
  const cellSize = Math.floor(size / cells);

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if ((r + c) % 2 === 0 || (r * c) % 3 === 0 || (r < 3 && c < 3) || (r > 10 && c < 3) || (r < 3 && c > 10)) {
        ctx.fillRect(c * cellSize, r * cellSize, cellSize - 1, cellSize - 1);
      }
    }
  }
}

function shareLinkedInCert(certId = "INF-2026-9080") {
  triggerConfetti();
  alert(`🔗 Certificate Verification Link for ${certId} copied to clipboard!\n\nRedirecting to LinkedIn Add to Profile...`);
}


// --- CANVAS CHARTS ---
function renderAdminChart() {
  const canvas = document.getElementById('adminAnalyticsChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = 200;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const data = [30, 50, 75, 110, 140, 190];
  const barWidth = 30;
  const gap = 20;
  const startX = 30;

  data.forEach((val, idx) => {
    const x = startX + idx * (barWidth + gap);
    const h = val * 0.8;
    const y = canvas.height - h - 25;

    ctx.fillStyle = '#2563eb';
    ctx.fillRect(x, y, barWidth, h);

    ctx.fillStyle = appState.theme === 'dark' ? '#9ca3af' : '#475569';
    ctx.font = '10px sans-serif';
    ctx.fillText(`M${idx+1}`, x + 6, canvas.height - 8);
  });
}

// --- WHY INFYSKILL 3D ISOMETRIC LAYER SCROLL INTERACTION ---
let whyActiveIndex = 0;

function setWhyActiveIndex(index) {
  whyActiveIndex = index;
  
  // Update 3D isometric layers
  for (let i = 0; i < 4; i++) {
    const layer = document.getElementById(`isoLayer${i}`);
    const slide = document.getElementById(`whySlide${i}`);
    const dot = document.getElementById(`whyDot${i}`);
    
    if (layer) {
      if (i === index) {
        layer.classList.add('active');
      } else {
        layer.classList.remove('active');
      }
    }
    
    if (slide) {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    }

    if (dot) {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    }
  }
}

// Scroll-driven trigger observer for Why InfySkill steps
document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.why-scroll-step');
  if (steps.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index') || '0', 10);
          setWhyActiveIndex(index);
        }
      });
    }, {
      root: null,
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0.2
    });

    steps.forEach((step) => observer.observe(step));
  }
});

// --- INTERACTIVE COURSE SEARCH & CATEGORY FILTER ---
let currentSelectedCategory = 'all';

function selectCourseCategory(category, buttonEl) {
  currentSelectedCategory = category;
  
  // Update active pill styling
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.classList.remove('active');
  });
  if (buttonEl) buttonEl.classList.add('active');

  filterCourses();
}

function filterCourses() {
  const searchInput = document.getElementById('courseSearchInput');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const cards = document.querySelectorAll('#coursesCardsGrid .course-card-premium');
  let visibleCount = 0;

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category') || '';
    const cardKeywords = (card.getAttribute('data-keywords') || '').toLowerCase();
    const cardTitle = (card.querySelector('.course-title-text')?.innerText || '').toLowerCase();
    const cardDesc = (card.querySelector('.course-desc-text')?.innerText || '').toLowerCase();
    
    // Category match
    const categoryMatches = (currentSelectedCategory === 'all' || cardCategory === currentSelectedCategory);

    // Search query match
    const searchMatches = (!query || cardTitle.includes(query) || cardDesc.includes(query) || cardKeywords.includes(query));

    if (categoryMatches && searchMatches) {
      card.classList.remove('hidden-card');
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.classList.add('hidden-card');
      card.style.display = 'none';
    }
  });

  // Update counter and empty state
  const resultCountEl = document.getElementById('coursesResultCount');
  if (resultCountEl) {
    resultCountEl.innerHTML = `Showing <strong>${visibleCount}</strong> of 26 courses`;
  }

  const noResultsEl = document.getElementById('noCoursesFoundCard');
  if (noResultsEl) {
    noResultsEl.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}

function resetCourseFilters() {
  const searchInput = document.getElementById('courseSearchInput');
  if (searchInput) searchInput.value = '';
  
  currentSelectedCategory = 'all';
  document.querySelectorAll('.category-pill').forEach((pill, idx) => {
    if (idx === 0) pill.classList.add('active');
    else pill.classList.remove('active');
  });

  filterCourses();
}


/* ==========================================================================
   INTERACTIVE LEARNING & FLASHCARD REVISION HUB ENGINE (9 CARDS PER SUBJECT)
   ========================================================================== */

const flashcardsDatabase = {
  python: {
    title: "Python Programming",
    icon: "fa-brands fa-python",
    cards: [
      { id: "py1", num: "#01", cat: "Core", icon: "fa-code", prompt: "What is a Variable & Dynamic Typing in Python?", answer: "Variables store data in memory without needing explicit type declarations. Python automatically determines the data type at runtime.", example: "x = 10 (int), x = 'Hello' (str)" },
      { id: "py2", num: "#02", cat: "Data Types", icon: "fa-arrows-split-up-and-left", prompt: "What is the difference between a List and a Tuple?", answer: "Lists are mutable (can be modified with append/pop) using [ ], while Tuples are immutable (read-only once created) using ( ) for safer, faster memory.", example: "list = [1, 2], tuple = (1, 2)" },
      { id: "py3", num: "#03", cat: "Data Types", icon: "fa-book-atlas", prompt: "What is a Dictionary in Python?", answer: "An unordered collection of unique key-value pairs where keys must be immutable. Enables lightning-fast O(1) average lookup time.", example: "student = {'name': 'Alex', 'score': 95}" },
      { id: "py4", num: "#04", cat: "Syntax", icon: "fa-list-check", prompt: "What is List Comprehension?", answer: "A concise, elegant one-line syntax to generate a new list by applying an expression to each item in an existing iterable.", example: "[x*2 for x in range(5)] -> [0, 2, 4, 6, 8]" },
      { id: "py5", num: "#05", cat: "Functions", icon: "fa-bolt", prompt: "What is a Lambda Function?", answer: "A short, anonymous single-expression function defined with the 'lambda' keyword, frequently used with map(), filter(), and sorted().", example: "square = lambda x: x ** 2" },
      { id: "py6", num: "#06", cat: "OOP", icon: "fa-shapes", prompt: "What is a Class vs an Object in Python?", answer: "A Class is a blueprint that defines attributes and methods, while an Object is a real-world working instance created from that class.", example: "class Dog: pass; my_dog = Dog()" },
      { id: "py7", num: "#07", cat: "OOP", icon: "fa-sitemap", prompt: "What is Inheritance in OOP?", answer: "A mechanism where a child class inherits attributes and methods from a parent class, promoting clean code reusability.", example: "class ElectricCar(Car): pass" },
      { id: "py8", num: "#08", cat: "Advanced", icon: "fa-wand-magic-sparkles", prompt: "What is a Decorator in Python?", answer: "A function that takes another function as an argument, extends its behavior without modifying its source code, and returns the modified function.", example: "@timer or @login_required above def func()" },
      { id: "py9", num: "#09", cat: "Exceptions", icon: "fa-triangle-exclamation", prompt: "How does Exception Handling work in Python?", answer: "Uses 'try-except-finally' blocks to catch and handle runtime errors gracefully without crashing the whole application.", example: "try: 10/0 \nexcept ZeroDivisionError: print('Error')" }
    ]
  },
  ml: {
    title: "Machine Learning Using Python",
    icon: "fa-solid fa-brain",
    cards: [
      { id: "ml1", num: "#01", cat: "Core", icon: "fa-robot", prompt: "Supervised vs Unsupervised Learning?", answer: "Supervised learning trains on labeled data (input-output pairs). Unsupervised learning discovers hidden patterns and clusters in unlabeled data without guidance.", example: "House price prediction (Supervised) vs Customer segmentation (Unsupervised)." },
      { id: "ml2", num: "#02", cat: "Tasks", icon: "fa-chart-line", prompt: "Regression vs Classification in ML?", answer: "Regression predicts continuous numerical values (e.g. salary, temperature), whereas Classification predicts discrete category labels (e.g. spam/not spam).", example: "Salary ($85k) vs Placement status (Placed/Not Placed)." },
      { id: "ml3", num: "#03", cat: "Evaluation", icon: "fa-bezier-curve", prompt: "What is Overfitting vs Underfitting?", answer: "Overfitting means memorizing training noise (high variance, poor test performance). Underfitting means model is too simple to capture patterns (high bias).", example: "Complex deep tree (Overfitting) vs Straight line on curve (Underfitting)." },
      { id: "ml4", num: "#04", cat: "Optimization", icon: "fa-hill-rockslide", prompt: "What is Gradient Descent?", answer: "An iterative optimization algorithm that updates model weights in the direction of the negative gradient to minimize the loss function.", example: "W_new = W_old - (learning_rate * gradient)" },
      { id: "ml5", num: "#05", cat: "Algorithms", icon: "fa-tree", prompt: "Decision Tree vs Random Forest?", answer: "A Decision Tree splits data based on if-else rules. Random Forest is an ensemble of many decision trees that votes on the final prediction for higher accuracy.", example: "RandomForestClassifier(n_estimators=100)" },
      { id: "ml6", num: "#06", cat: "Algorithms", icon: "fa-grip-lines-vertical", prompt: "What is Support Vector Machine (SVM)?", answer: "A classifier that finds an optimal decision boundary (hyperplane) with the maximum margin between different classes in high-dimensional space.", example: "Classifying loan approvals with maximum margin." },
      { id: "ml7", num: "#07", cat: "Deep Learning", icon: "fa-diagram-project", prompt: "What is an Artificial Neural Network (ANN)?", answer: "A computing system inspired by biological brain neurons, composed of input, hidden, and output layers with adjustable connection weights.", example: "Perceptrons connected by non-linear activations." },
      { id: "ml8", num: "#08", cat: "Evaluation", icon: "fa-bullseye", prompt: "What is Precision vs Recall?", answer: "Precision = True Positives / (True + False Positives). Recall = True Positives / (True Positives + False Negatives).", example: "High Precision: fewer false alarms. High Recall: catch all sick patients." },
      { id: "ml9", num: "#09", cat: "Preprocessing", icon: "fa-scale-balanced", prompt: "Why is Feature Scaling important in ML?", answer: "Normalizes feature values to a uniform scale (e.g. 0 to 1 or mean=0, std=1), preventing large-magnitude features from dominating gradient updates.", example: "StandardScaler() or MinMaxScaler() in Scikit-Learn." }
    ]
  },
  java: {
    title: "Java Programming Language",
    icon: "fa-brands fa-java",
    cards: [
      { id: "jv1", num: "#01", cat: "Architecture", icon: "fa-microchip", prompt: "What is JDK vs JRE vs JVM?", answer: "JDK is the development toolkit with javac compiler; JRE provides runtime libraries to run apps; JVM executes the compiled bytecode on any OS.", example: "'Write Once, Run Anywhere' (WORA) philosophy." },
      { id: "jv2", num: "#02", cat: "OOP", icon: "fa-shield", prompt: "What are the 4 Core Pillars of OOP?", answer: "Encapsulation (data hiding), Inheritance (code reuse), Polymorphism (multiple forms), and Abstraction (hiding implementation details).", example: "The foundational architecture of enterprise Java applications." },
      { id: "jv3", num: "#03", cat: "OOP", icon: "fa-clone", prompt: "Method Overloading vs Method Overriding?", answer: "Overloading: same method name with different parameters in the same class (compile-time). Overriding: subclass redefines superclass method (runtime).", example: "add(int, int) vs @Override void sound()" },
      { id: "jv4", num: "#04", cat: "Keywords", icon: "fa-anchor", prompt: "What are the 'static' and 'final' keywords?", answer: "'static' belongs to the class itself rather than object instances. 'final' makes variables constant, methods non-overridable, and classes non-inheritable.", example: "static int count = 0; final double PI = 3.14159;" },
      { id: "jv5", num: "#05", cat: "OOP", icon: "fa-puzzle-piece", prompt: "Abstract Class vs Interface in Java?", answer: "Abstract classes can have state variables and both concrete/abstract methods. Interfaces define pure contracts (100% abstract methods, or default in Java 8+).", example: "class Bird implements Flyable, Swimmable" },
      { id: "jv6", num: "#06", cat: "Collections", icon: "fa-list-ol", prompt: "ArrayList vs HashMap in Java?", answer: "ArrayList stores an ordered, resizable list of elements with index access. HashMap stores key-value pairs with fast O(1) average lookup.", example: "List<String> list = new ArrayList<>(); Map<K,V> map = new HashMap<>();" },
      { id: "jv7", num: "#07", cat: "Exceptions", icon: "fa-triangle-exclamation", prompt: "How does Try-Catch-Finally work?", answer: "'try' wraps error-prone code, 'catch' handles the exception, and 'finally' executes unconditionally to clean up resources like database connections.", example: "try {...} catch (Exception e) {...} finally { db.close(); }" },
      { id: "jv8", num: "#08", cat: "Concurrency", icon: "fa-bolt", prompt: "What is Multithreading in Java?", answer: "Executing multiple lightweight threads concurrently to maximize CPU utilization, achieved by implementing the Runnable interface or extending Thread.", example: "Thread t = new Thread(() -> System.out.println('Running')); t.start();" },
      { id: "jv9", num: "#09", cat: "Memory", icon: "fa-broom", prompt: "What is Garbage Collection in JVM?", answer: "An automatic memory management process in JVM that identifies and destroys unreachable objects in heap memory to reclaim RAM.", example: "Eliminates manual memory leaks common in C/C++." }
    ]
  },
  webdev: {
    title: "Full-Stack Web Development",
    icon: "fa-solid fa-globe",
    cards: [
      { id: "wd1", num: "#01", cat: "CSS", icon: "fa-box", prompt: "What is the CSS Box Model?", answer: "The foundational layout structure of every HTML element consisting of Content, Padding (inner spacing), Border, and Margin (outer spacing).", example: "box-sizing: border-box includes padding in total width." },
      { id: "wd2", num: "#02", cat: "CSS", icon: "fa-table-columns", prompt: "CSS Flexbox vs CSS Grid?", answer: "Flexbox is 1-dimensional (aligning items along rows OR columns). CSS Grid is 2-dimensional (aligning items across rows AND columns simultaneously).", example: "display: flex vs display: grid; grid-template-columns: repeat(3, 1fr);" },
      { id: "wd3", num: "#03", cat: "JavaScript", icon: "fa-brackets-curly", prompt: "let vs const vs var in JavaScript?", answer: "'let' has block scope and can be reassigned; 'const' has block scope and cannot be reassigned; 'var' is older function-scoped and hoisted.", example: "const API_KEY = 'secret'; let count = 0;" },
      { id: "wd4", num: "#04", cat: "DOM", icon: "fa-sitemap", prompt: "What is the Document Object Model (DOM)?", answer: "A tree representation of HTML elements that JavaScript can access and manipulate dynamically to change text, styles, and attributes.", example: "document.getElementById('header').innerText = 'Welcome';" },
      { id: "wd5", num: "#05", cat: "Async JS", icon: "fa-forward-step", prompt: "What is Async / Await & Promises?", answer: "Promises represent the eventual result of an async task. Async/await provides clean, synchronous-looking syntax on top of Promises.", example: "const res = await fetch(url); const data = await res.json();" },
      { id: "wd6", num: "#06", cat: "APIs", icon: "fa-cloud-arrow-down", prompt: "What is a RESTful API & JSON?", answer: "REST uses standard HTTP methods (GET, POST, PUT, DELETE) to manage resources. JSON is the lightweight text format used for data exchange.", example: "GET /api/courses/2 returns {\"id\": 2, \"title\": \"Java\"}" },
      { id: "wd7", num: "#07", cat: "React", icon: "fa-atom", prompt: "What is a React Component & JSX?", answer: "A reusable, self-contained UI function that accepts props and returns JSX — a JavaScript syntax extension that looks like HTML.", example: "function Card({ title }) { return <h3>{title}</h3>; }" },
      { id: "wd8", num: "#08", cat: "React Hooks", icon: "fa-plug", prompt: "What are React State and Hooks?", answer: "State is dynamic component data. Hooks like useState manage state values and useEffect manages side-effects (API fetching, subscriptions).", example: "const [count, setCount] = useState(0);" },
      { id: "wd9", num: "#09", cat: "Backend", icon: "fa-server", prompt: "What is Node.js and Express?", answer: "Node.js runs JavaScript on the server outside the browser. Express is a minimalist web framework for building scalable backend APIs.", example: "app.get('/api/users', (req, res) => res.json(users));" }
    ]
  },
  datascience: {
    title: "Data Science & Analytics",
    icon: "fa-solid fa-chart-pie",
    cards: [
      { id: "ds1", num: "#01", cat: "Python Libs", icon: "fa-table", prompt: "What is a Pandas DataFrame?", answer: "A 2-dimensional labeled data structure with columns of potentially different types, resembling an Excel spreadsheet or SQL table.", example: "df = pd.read_csv('dataset.csv'); df.head()" },
      { id: "ds2", num: "#02", cat: "Python Libs", icon: "fa-calculator", prompt: "What is NumPy and why is it fast?", answer: "A fundamental library for scientific computing in Python that provides contiguous N-dimensional arrays implemented in C for fast vector math.", example: "arr = np.array([1, 2, 3]); arr * 2" },
      { id: "ds3", num: "#03", cat: "Workflow", icon: "fa-filter-circle-xmark", prompt: "What is Data Cleaning & Preprocessing?", answer: "The process of identifying and fixing missing values, incorrect formats, duplicates, and noisy records from a raw dataset.", example: "df.dropna(), df.fillna(df.mean()), df.drop_duplicates()" },
      { id: "ds4", num: "#04", cat: "Workflow", icon: "fa-magnifying-glass-chart", prompt: "What is Exploratory Data Analysis (EDA)?", answer: "Analyzing and visualizing datasets using statistical graphics to summarize main characteristics and discover hidden patterns.", example: "Histograms, scatter plots, correlation heatmaps." },
      { id: "ds5", num: "#05", cat: "Statistics", icon: "fa-scale-unbalanced", prompt: "Correlation vs Causation?", answer: "Correlation measures statistical association between two variables. Causation proves that a change in one directly causes the other.", example: "Ice cream sales and drowning rates correlate, but don't cause." },
      { id: "ds6", num: "#06", cat: "Statistics", icon: "fa-bell", prompt: "What is a Normal Distribution?", answer: "A symmetrical bell curve where 68% of data falls within 1 standard deviation of the mean, and 95% falls within 2 standard deviations.", example: "Test scores and physical measurements follow normal curves." },
      { id: "ds7", num: "#07", cat: "Statistics", icon: "fa-circle-exclamation", prompt: "What is an Outlier and how to detect it?", answer: "A data point that differs significantly from other observations. Detected using IQR (Interquartile Range) rule, Z-scores, or box plots.", example: "Values beyond Q1 - 1.5*IQR or Q3 + 1.5*IQR." },
      { id: "ds8", num: "#08", cat: "Reduction", icon: "fa-compress", prompt: "What is Principal Component Analysis (PCA)?", answer: "A dimensionality reduction technique that transforms high-dimensional features into principal components while retaining maximum variance.", example: "Compressing 50 features into 2 for 2D visualization." },
      { id: "ds9", num: "#09", cat: "Databases", icon: "fa-database", prompt: "Why is SQL essential for Data Scientists?", answer: "SQL is the universal query language used to extract, filter, aggregate, and join structured tables directly from enterprise databases.", example: "SELECT dept, AVG(salary) FROM employees GROUP BY dept;" }
    ]
  },
  cloud_cyber: {
    title: "Cloud & Cyber Security",
    icon: "fa-solid fa-cloud-bolt",
    cards: [
      { id: "cc1", num: "#01", cat: "Cloud", icon: "fa-layer-group", prompt: "IaaS vs PaaS vs SaaS in Cloud?", answer: "IaaS provides raw infrastructure (VMs/EC2); PaaS provides runtime environment without OS management (Heroku); SaaS delivers finished apps (Gmail).", example: "AWS EC2 (IaaS), Elastic Beanstalk (PaaS), Google Docs (SaaS)." },
      { id: "cc2", num: "#02", cat: "DevOps", icon: "fa-box", prompt: "What is Docker Containerization?", answer: "Packaging an application and all its dependencies, system libraries, and runtime into a single lightweight, isolated container image.", example: "Guarantees identical behavior across dev and cloud production." },
      { id: "cc3", num: "#03", cat: "DevOps", icon: "fa-dharmachakra", prompt: "What is Kubernetes (K8s)?", answer: "An open-source container orchestration platform that automates deployment, scaling, load balancing, and self-healing of Docker containers.", example: "Automatically spins up more container pods during traffic spikes." },
      { id: "cc4", num: "#04", cat: "AWS", icon: "fa-server", prompt: "Amazon S3 vs Amazon EC2?", answer: "Amazon S3 is scalable object storage for files, media, and backups. Amazon EC2 provides resizable virtual compute servers on-demand.", example: "Storing resumes in S3 while running backend on EC2." },
      { id: "cc5", num: "#05", cat: "DevOps", icon: "fa-infinity", prompt: "What is a CI/CD Pipeline?", answer: "Continuous Integration (automated code testing & merging) and Continuous Deployment (automated deployment to production on every commit).", example: "GitHub Actions, Jenkins, GitLab CI." },
      { id: "cc6", num: "#06", cat: "Security", icon: "fa-key", prompt: "Symmetric vs Asymmetric Encryption?", answer: "Symmetric uses one shared key for encryption and decryption (AES). Asymmetric uses a Public key to encrypt and Private key to decrypt (RSA).", example: "HTTPS / SSL uses asymmetric handshake then symmetric session." },
      { id: "cc7", num: "#07", cat: "Web Security", icon: "fa-syringe", prompt: "What is SQL Injection (SQLi)?", answer: "A vulnerability where an attacker injects malicious SQL commands through input fields to view or manipulate database records.", example: "Prevented by using parameterized queries and prepared statements." },
      { id: "cc8", num: "#08", cat: "Web Security", icon: "fa-code", prompt: "What is Cross-Site Scripting (XSS)?", answer: "A security flaw where attackers inject malicious client-side JavaScript into trusted websites viewed by other unsuspecting users.", example: "Stealing session cookies. Prevented with input sanitization." },
      { id: "cc9", num: "#09", cat: "Architecture", icon: "fa-fingerprint", prompt: "Zero Trust Architecture & 2FA?", answer: "Zero Trust requires strict identity verification for every request ('Never Trust, Always Verify'). 2FA requires password + mobile OTP token.", example: "Prevents unauthorized corporate network intrusions." }
    ]
  },
  ev: {
    title: "Hybrid & Electric Vehicles (EV)",
    icon: "fa-solid fa-car-battery",
    cards: [
      { id: "ev1", num: "#01", cat: "Types", icon: "fa-car", prompt: "BEV vs HEV vs PHEV?", answer: "BEV is 100% pure electric with no petrol engine. HEV is self-charging hybrid. PHEV is a plug-in hybrid with a larger rechargeable battery pack.", example: "Tesla Model 3 (BEV), Toyota Hyryder (HEV), BMW 330e (PHEV)." },
      { id: "ev2", num: "#02", cat: "Battery", icon: "fa-atom", prompt: "Why Lithium-ion Batteries in EVs?", answer: "They offer high energy density (more km range per kg), long cycle life, high power delivery, and low self-discharge rates.", example: "NMC (Nickel Manganese Cobalt) and LFP (Lithium Iron Phosphate)." },
      { id: "ev3", num: "#03", cat: "Control", icon: "fa-microchip", prompt: "What is a Battery Management System (BMS)?", answer: "The electronic brain of the battery pack that monitors cell voltages, temperatures, state of charge, and balances cells to prevent fires.", example: "Actively shuts down current if temperatures exceed safety thresholds." },
      { id: "ev4", num: "#04", cat: "Metrics", icon: "fa-battery-half", prompt: "State of Charge (SoC) vs State of Health (SoH)?", answer: "SoC is the fuel gauge (0% to 100% current charge). SoH is the battery's overall health condition compared to when it was brand new.", example: "SoC = 80% remaining today; SoH = 92% health after 100,000 km." },
      { id: "ev5", num: "#05", cat: "Energy", icon: "fa-arrows-rotate", prompt: "How does Regenerative Braking work?", answer: "When slowing down, the electric traction motor acts as a generator, capturing kinetic energy and feeding electricity back into the battery pack.", example: "Recovers 10-25% of energy during city driving." },
      { id: "ev6", num: "#06", cat: "Motors", icon: "fa-gear", prompt: "BLDC vs PMSM Electric Motors?", answer: "BLDC motors are brushless and cost-effective. PMSM motors use permanent magnets on the rotor for maximum torque density and efficiency.", example: "BLDC used in 2-wheelers; PMSM standard in high-performance EVs." },
      { id: "ev7", num: "#07", cat: "Electronics", icon: "fa-wave-square", prompt: "What is a Traction Inverter?", answer: "Converts direct current (DC) from the high-voltage battery into variable-frequency alternating current (AC) to drive the traction motor.", example: "Uses Silicon Carbide (SiC) MOSFETs for 98% efficiency." },
      { id: "ev8", num: "#08", cat: "Charging", icon: "fa-bolt", prompt: "AC Level 2 vs DC Fast Charging?", answer: "AC Level 2 (7-22 kW) uses onboard vehicle charger for slow overnight charging. DC Fast Charging (50-350 kW) directly charges battery to 80% in 20-30 mins.", example: "Home wallbox (AC) vs Highway hyperchargers (DC)." },
      { id: "ev9", num: "#09", cat: "Thermal", icon: "fa-temperature-half", prompt: "Why is a Thermal Management System (TMS) vital?", answer: "Maintains battery cells within their ideal temperature window (20°C - 35°C) to maximize fast charging speed, range, and battery lifespan.", example: "Liquid glycol cooling loops around battery modules." }
    ]
  },
  iot_embedded: {
    title: "IoT & Embedded Systems",
    icon: "fa-solid fa-microchip",
    cards: [
      { id: "iot1", num: "#01", cat: "Hardware", icon: "fa-microchip", prompt: "Microcontroller vs Microprocessor?", answer: "A Microcontroller (MCU) integrates CPU, RAM, ROM, and I/O pins onto a single chip (e.g. ESP32). A Microprocessor requires external RAM/ROM (e.g. Intel i7).", example: "Arduino (MCU) vs Raspberry Pi (Microprocessor SoC)." },
      { id: "iot2", num: "#02", cat: "Hardware", icon: "fa-arrows-to-dot", prompt: "Sensors vs Actuators in IoT?", answer: "Sensors convert physical phenomena (temperature, light, pressure) into electrical signals. Actuators convert electrical signals into physical motion.", example: "DHT11 (Temp Sensor) and Servo Motor (Actuator)." },
      { id: "iot3", num: "#03", cat: "Pins", icon: "fa-diagram-project", prompt: "What are GPIO Pins?", answer: "General Purpose Input/Output pins on a microcontroller that can be programmed in software to read digital inputs or write digital output voltages.", example: "digitalWrite(13, HIGH) turns on LED." },
      { id: "iot4", num: "#04", cat: "Protocols", icon: "fa-network-wired", prompt: "I2C vs SPI Serial Protocols?", answer: "I2C is a 2-wire synchronous bus (SDA, SCL) supporting multiple devices. SPI is a faster 4-wire bus (MOSI, MISO, SCK, CS) for rapid streaming.", example: "OLED display on I2C; SD Card module on SPI." },
      { id: "iot5", num: "#05", cat: "Protocols", icon: "fa-arrows-left-right", prompt: "What is UART Communication?", answer: "Universal Asynchronous Receiver-Transmitter — an asynchronous serial protocol using two dedicated lines (TX to transmit, RX to receive).", example: "Serial monitor debugging at 115200 baud rate." },
      { id: "iot6", num: "#06", cat: "IoT Protocol", icon: "fa-satellite-dish", prompt: "What is MQTT Protocol?", answer: "A lightweight publish/subscribe messaging protocol designed specifically for low-bandwidth, high-latency IoT networks.", example: "Sensor publishes temp to 'home/livingroom/temp' topic." },
      { id: "iot7", num: "#07", cat: "Signals", icon: "fa-wave-square", prompt: "What is PWM (Pulse Width Modulation)?", answer: "A technique of creating analog-like voltages by rapidly switching a digital signal ON and OFF and varying the duty cycle (ON time ratio).", example: "Dimming LED brightness or controlling motor speed." },
      { id: "iot8", num: "#08", cat: "Signals", icon: "fa-arrow-right-arrow-left", prompt: "What is an ADC (Analog to Digital Converter)?", answer: "A hardware peripheral that converts continuous analog voltages from sensors into discrete digital numbers for MCU processing.", example: "10-bit ADC converts 0-3.3V into 0-1023 integer value." },
      { id: "iot9", num: "#09", cat: "OS", icon: "fa-clock", prompt: "What is an RTOS (Real-Time Operating System)?", answer: "An operating system designed for embedded applications where tasks must be processed with strict, deterministic timing deadlines.", example: "FreeRTOS managing concurrent sensor reading tasks." }
    ]
  },
  vlsi_cad: {
    title: "VLSI & AutoCAD Design",
    icon: "fa-solid fa-microchip",
    cards: [
      { id: "vl1", num: "#01", cat: "Chips", icon: "fa-microchip", prompt: "ASIC vs FPGA in VLSI?", answer: "ASIC is permanently custom-manufactured for one dedicated application. FPGA is field-programmable hardware reconfigurable via HDL code.", example: "Crypto mining ASIC vs prototype radar DSP on Xilinx FPGA." },
      { id: "vl2", num: "#02", cat: "Design", icon: "fa-file-code", prompt: "What is RTL Design & Verilog HDL?", answer: "Register Transfer Level models digital circuits in terms of signal flow between hardware registers. Verilog is the hardware description language.", example: "always @(posedge clk) begin q <= d; end" },
      { id: "vl3", num: "#03", cat: "Flow", icon: "fa-gears", prompt: "What is Logic Synthesis in VLSI?", answer: "The automated process of converting high-level RTL code into a gate-level netlist of logic gates (NAND, NOR, Flip-Flops) optimized for area and speed.", example: "Tools: Synopsys Design Compiler, Cadence Genus." },
      { id: "vl4", num: "#04", cat: "Timing", icon: "fa-stopwatch", prompt: "What is Static Timing Analysis (STA)?", answer: "A simulation-free method of verifying whether all signal paths in a digital chip design meet setup and hold time constraints across all clock cycles.", example: "Ensures no timing violations before tape-out." },
      { id: "vl5", num: "#05", cat: "Transistors", icon: "fa-atom", prompt: "What is CMOS & MOSFET Technology?", answer: "CMOS pairs NMOS and PMOS transistors in complementary symmetry for near-zero static power. MOSFET is the fundamental voltage-controlled switch.", example: "Sub-3nm Gate-All-Around (GAA) FETs in latest CPUs." },
      { id: "vl6", num: "#06", cat: "Physical", icon: "fa-draw-polygon", prompt: "What is Place and Route (P&R)?", answer: "The physical design stage where synthesized logic cells are placed into specific chip floorplan coordinates and interconnected with metal wires.", example: "Tools: Synopsys IC Compiler, Cadence Innovus." },
      { id: "vl7", num: "#07", cat: "CAD", icon: "fa-compass-drafting", prompt: "2D Drafting vs 3D Modeling in CAD?", answer: "2D drafting creates flat technical orthographic drawings with dimensions. 3D modeling builds realistic solid geometry that can be rotated and simulated.", example: "2D blueprint vs 3D solid engine block." },
      { id: "vl8", num: "#08", cat: "CAD Tools", icon: "fa-arrow-up-right-from-square", prompt: "Extrude vs Revolve Features in CAD?", answer: "Extrude adds depth by projecting a 2D sketch linearly along the Z-axis. Revolve creates 3D symmetrical geometry by revolving a sketch 360° around an axis.", example: "Extruding a cylinder vs revolving a pulley wheel." },
      { id: "vl9", num: "#09", cat: "Manufacturing", icon: "fa-ruler-combined", prompt: "What is GD&T (Geometric Dimensioning)?", answer: "A standardized engineering symbolic language used on technical drawings to specify the allowable variation of geometric part features.", example: "Concentricity, perpendicularity, surface flatness." }
    ]
  },
  psychology: {
    title: "Psychology & Cognitive Science",
    icon: "fa-solid fa-head-side-virus",
    cards: [
      { id: "psy1", num: "#01", cat: "Neuroscience", icon: "fa-network-wired", prompt: "What is Neuroplasticity?", answer: "The brain's lifelong ability to reorganize itself by forming new neural pathways and connections in response to learning, practice, and experience.", example: "Mastering a new coding language rewires neural circuits." },
      { id: "psy2", num: "#02", cat: "Learning", icon: "fa-bell", prompt: "Classical vs Operant Conditioning?", answer: "Classical conditioning pairs an automatic response with a neutral trigger (Pavlov). Operant conditioning uses rewards and consequences to shape voluntary behavior.", example: "Phone chime trigger vs earning SkillCoins for study streak." },
      { id: "psy3", num: "#03", cat: "Intelligence", icon: "fa-heart-pulse", prompt: "What is Emotional Intelligence (EQ)?", answer: "The ability to recognize, understand, manage, and reason with our own emotions and empathetically navigate relationships with others.", example: "Staying calm and constructive during high-pressure tech interviews." },
      { id: "psy4", num: "#04", cat: "Memory", icon: "fa-memory", prompt: "Working Memory vs Long-Term Memory?", answer: "Working memory holds a small amount of information (4-7 chunks) temporarily for immediate processing. Long-term memory stores vast knowledge permanently.", example: "Remembering a phone number vs remembering your native language." },
      { id: "psy5", num: "#05", cat: "Cognition", icon: "fa-magnifying-glass-chart", prompt: "What is Confirmation Bias?", answer: "The cognitive tendency to search for, interpret, favor, and recall information that confirms preexisting beliefs while ignoring contrary evidence.", example: "Only reading tech articles praising your favorite framework." },
      { id: "psy6", num: "#06", cat: "Mindset", icon: "fa-seedling", prompt: "Growth Mindset vs Fixed Mindset?", answer: "A Growth Mindset (Carol Dweck) believes intelligence and skills can be developed through dedication and effort; a Fixed Mindset believes talent is static.", example: "'I haven't learned this concept yet' vs 'I'm bad at coding'." },
      { id: "psy7", num: "#07", cat: "Motivation", icon: "fa-pyramid-chart", prompt: "What is Maslow's Hierarchy of Needs?", answer: "A 5-tier psychological model of human needs: Physiological -> Safety -> Love & Belonging -> Esteem -> Self-Actualization.", example: "Basic financial security must be met before self-actualization." },
      { id: "psy8", num: "#08", cat: "Cognition", icon: "fa-masks-theater", prompt: "What is Cognitive Dissonance?", answer: "Mental discomfort experienced by someone holding two contradictory beliefs, values, or actions simultaneously (Leon Festinger).", example: "Knowing smoking is unhealthy while continuing to smoke." },
      { id: "psy9", num: "#09", cat: "Habits", icon: "fa-arrows-spin", prompt: "What is The Habit Loop?", answer: "A neurological loop consisting of 3 parts: Cue (trigger) -> Routine (action taken) -> Reward (benefit obtained), cementing automatic habits in the brain.", example: "Feeling bored (Cue) -> Opening study deck (Routine) -> Earning XP (Reward)." }
    ]
  },
  business: {
    title: "HR, Digital Marketing & Stock Market",
    icon: "fa-solid fa-briefcase",
    cards: [
      { id: "biz1", num: "#01", cat: "HR", icon: "fa-users-gear", prompt: "What is Talent Acquisition & KPIs in HR?", answer: "Talent Acquisition is the strategic long-term process of finding top skilled specialists. KPIs measure recruitment speed, quality, and retention.", example: "Candidate placement percentage and average time-to-hire." },
      { id: "biz2", num: "#02", cat: "HR", icon: "fa-handshake", prompt: "Employee Onboarding & Retention?", answer: "Onboarding integrates new hires into the company culture for rapid productivity. Retention strategies keep top performers engaged long-term.", example: "Structured 90-day engineering mentorship roadmap." },
      { id: "biz3", num: "#03", cat: "Marketing", icon: "fa-magnifying-glass", prompt: "What is Search Engine Optimization (SEO)?", answer: "The practice of optimizing website content, technical speed, and backlinks to rank higher in organic search engine results on Google.", example: "Targeting high-intent keywords like 'Python career training'." },
      { id: "biz4", num: "#04", cat: "Marketing", icon: "fa-hand-pointer", prompt: "What is Pay-Per-Click (PPC) Advertising?", answer: "An online advertising model where advertisers pay a fee each time one of their ads is clicked by a user (e.g. Google Ads, Meta Ads).", example: "Bidding on Google search keyword ads." },
      { id: "biz5", num: "#05", cat: "Marketing", icon: "fa-arrow-trend-up", prompt: "What is Conversion Rate Optimization (CRO)?", answer: "The systematic process of increasing the percentage of website visitors who take a desired action (like enrolling or signing up).", example: "A/B testing CTA button colors and copy to boost signups from 2% to 5%." },
      { id: "biz6", num: "#06", cat: "Finance", icon: "fa-scale-balanced", prompt: "Fundamental vs Technical Analysis in Stocks?", answer: "Fundamental analysis evaluates intrinsic value from balance sheets and earnings. Technical analysis forecasts price moves using charts and volume.", example: "Analyzing P/E ratio vs reading RSI candlestick patterns." },
      { id: "biz7", num: "#07", cat: "Finance", icon: "fa-chart-candlestick", prompt: "What are Candlestick Charts & Support/Resistance?", answer: "Candlesticks show Open, High, Low, Close prices. Support is the price floor where buying enters; Resistance is the price ceiling where selling enters.", example: "Buying at support bounce with high trading volume." },
      { id: "biz8", num: "#08", cat: "Finance", icon: "fa-shield-halved", prompt: "What is a Stop-Loss Order?", answer: "An automatic order placed with a broker to sell a stock when it reaches a specific price, limiting potential financial loss on a trade.", example: "Buying stock at Rs 100 with stop-loss set at Rs 95 to cap loss at 5%." },
      { id: "biz9", num: "#09", cat: "Finance", icon: "fa-percent", prompt: "Portfolio Diversification & ROI?", answer: "Diversification spreads capital across different assets to lower risk. ROI calculates investment efficiency: (Net Profit / Initial Cost) * 100.", example: "Investing across IT stocks, index funds, and gold." }
    ]
  },
  telugu_tracks: {
    title: "Telugu Programming Tracks",
    icon: "fa-solid fa-language",
    cards: [
      { id: "tel1", num: "#01", cat: "Core", icon: "fa-code", prompt: "What is a Variable in Telugu (వేరియబుల్ అంటే ఏమిటి)?", answer: "డేటాను లేదా విలువలను మెమరీలో భద్రపరచుకోవడానికి ఉపయోగించే ఒక పేరునే వేరియబుల్ అంటారు. ఇది ప్రోగ్రామ్‌లో విలువను నిల్వ చేస్తుంది.", example: "a = 10 (ఇక్కడ 'a' అనేది 10ని నిల్వ చేసే వేరియబుల్)" },
      { id: "tel2", num: "#02", cat: "Data Types", icon: "fa-cubes", prompt: "What are Data Types in Telugu (డేటా రకాలు)?", answer: "మనం ఇచ్చే సమాచారం ఏ రకమైనదో కంప్యూటర్‌కు తెలిపే పద్ధతి. ఉదాహరణకు: int (సంఖ్యలు), float (దశాంశాలు), str (టెక్స్ట్), bool (సత్యం/అసత్యం).", example: "age = 22, name = 'సాయి'" },
      { id: "tel3", num: "#03", cat: "Control Flow", icon: "fa-arrows-split-up-and-left", prompt: "What is If-Else Condition in Telugu?", answer: "ఒక షరతు నిజమా (True) లేక అబద్ధమా (False) అని సరిచూసి, దాని ఆధారంగా సరైన కోడ్ బ్లాక్‌ను అమలు చేసే నిర్ణయాత్మక ప్రక్రియ.", example: "if marks >= 35: print('Pass') else: print('Fail')" },
      { id: "tel4", num: "#04", cat: "Loops", icon: "fa-arrows-spin", prompt: "What is a Loop in Telugu (లూప్ అంటే ఏమిటి)?", answer: "ఒకే పనిని లేదా కోడ్ బ్లాక్‌ను మళ్ళీ మళ్ళీ పునరావృతం (Repeat) చేయడానికి లూప్స్ (for, while) ఉపయోగిస్తారు.", example: "for i in range(5): print(i)" },
      { id: "tel5", num: "#05", cat: "Functions", icon: "fa-gears", prompt: "What is a Function in Telugu (ఫంక్షన్)?", answer: "ఒక నిర్దిష్టమైన పనిని చేయడానికి రాసిన కోడ్ భాగం. దీనిని ఎన్నిసార్లయినా సులభంగా తిరిగి ఉపయోగించవచ్చు (Reusability).", example: "def add(x, y): return x + y" },
      { id: "tel6", num: "#06", cat: "OOP", icon: "fa-shapes", prompt: "What is Class and Object in Telugu?", answer: "క్లాస్ (Class) అనేది ఒక బ్లూప్రింట్ లేదా ప్లాన్ లాంటిది. ఆ ప్లాన్ ప్రకారం సృష్టించబడిన నిజమైన రూపాన్ని ఆబ్జెక్ట్ (Object) అంటారు.", example: "Class: Car -> Object: Tesla, Hyundai" },
      { id: "tel7", num: "#07", cat: "OOP", icon: "fa-sitemap", prompt: "What is Inheritance in Telugu (వారసత్వ నిర్మాణం)?", answer: "ఒక పేరెంట్ క్లాస్ లోని గుణాలను మరియు ఫంక్షన్లను చైల్డ్ క్లాస్ స్వయంచాలకంగా పొందడాన్ని ఇన్‌హెరిటెన్స్ అంటారు.", example: "class Car extends Vehicle {}" },
      { id: "tel8", num: "#08", cat: "Web Dev", icon: "fa-code", prompt: "HTML & CSS in Telugu (వెబ్ డిజైన్ బేసిక్స్)?", answer: "HTML వెబ్‌పేజీ నిర్మాణాన్ని (Structure) తయారు చేస్తుంది. CSS ఆ పేజీకి అందమైన రంగులు మరియు డిజైన్లను (Styling) అందిస్తుంది.", example: "<h1>హలో ఇన్ఫీస్కిల్</h1>" },
      { id: "tel9", num: "#09", cat: "Database", icon: "fa-database", prompt: "What is a Database in Telugu (డేటాబేస్)?", answer: "భారీ మొత్తంలో సమాచారాన్ని పట్టికల రూపంలో క్రమపద్ధతిలో భద్రపరిచే మరియు శోధించే వ్యవస్థ (ఉదా: MySQL, PostgreSQL).", example: "విద్యార్థుల వివరాలు స్టోర్ చేసే టేబుల్స్." }
    ]
  }
};

let currentFlashcardDeckKey = 'python';
let currentFlashcardDeck = [];
let currentMasteredSet = new Set();

function initFlashcards() {
  currentFlashcardDeck = [...(flashcardsDatabase[currentFlashcardDeckKey]?.cards || [])];
  renderFlashcardsDeck();
}

function onFlashcardSubjectChange(subjectKey) {
  if (!flashcardsDatabase[subjectKey]) return;
  currentFlashcardDeckKey = subjectKey;

  // Clear search
  const searchInput = document.getElementById('flashcardSearchInput');
  if (searchInput) searchInput.value = '';

  currentFlashcardDeck = [...flashcardsDatabase[subjectKey].cards];
  renderFlashcardsDeck();
}

function renderFlashcardsDeck() {
  const container = document.getElementById('flashcardsGridContainer');
  const deckData = flashcardsDatabase[currentFlashcardDeckKey];
  if (!container || !deckData) return;

  const searchInput = document.getElementById('flashcardSearchInput');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  let visibleCount = 0;
  let html = '';

  currentFlashcardDeck.forEach((card, index) => {
    const isMastered = currentMasteredSet.has(card.id);
    const matchesSearch = !query || 
      card.prompt.toLowerCase().includes(query) || 
      card.answer.toLowerCase().includes(query) || 
      card.cat.toLowerCase().includes(query) ||
      (card.example && card.example.toLowerCase().includes(query));

    if (matchesSearch) {
      visibleCount++;
      html += `
        <div class="flashcard-card-3d" id="card-${card.id}" onclick="flipCard(this)">
          <div class="flashcard-inner">
            <!-- Front Face -->
            <div class="flashcard-front">
              <div class="flashcard-top-meta">
                <span class="flashcard-num-badge">${card.num || `#0${index + 1}`}</span>
                <span class="flashcard-category-tag">${card.cat || 'Core Concept'}</span>
              </div>
              <div class="flashcard-center-prompt">
                <i class="fa-solid ${card.icon || 'fa-brain'} flashcard-prompt-icon gradient-text"></i>
                <h3 class="flashcard-prompt-title">${card.prompt}</h3>
              </div>
              <div class="flashcard-bottom-hint">
                <i class="fa-solid fa-rotate"></i> Click to Reveal Answer
              </div>
            </div>

            <!-- Back Face -->
            <div class="flashcard-back">
              <div class="flashcard-back-header">
                <span class="flashcard-answer-label"><i class="fa-solid fa-lightbulb"></i> Key Concept Summary</span>
                <span class="flashcard-num-badge" style="background:rgba(255,255,255,0.1); color:#fff;">${card.num || `#0${index + 1}`}</span>
              </div>
              <div class="flashcard-definition-body">
                <p>${card.answer}</p>
                ${card.example ? `<div class="flashcard-example-note">💡 <strong>Quick Note:</strong> ${card.example}</div>` : ''}
              </div>
              <div class="flashcard-back-actions">
                <button type="button" class="flashcard-master-btn ${isMastered ? 'mastered' : ''}" onclick="toggleMasteredCard(event, '${card.id}')">
                  <i class="fa-solid ${isMastered ? 'fa-check-circle' : 'fa-circle'}"></i> ${isMastered ? 'Mastered' : 'Mark Mastered'}
                </button>
                <span style="font-size:0.75rem; color:#93c5fd;"><i class="fa-solid fa-arrow-rotate-left"></i> Click to flip</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  });

  container.innerHTML = html;

  // Empty state
  const noResultsEl = document.getElementById('noFlashcardsFound');
  if (noResultsEl) {
    noResultsEl.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}

function filterFlashcards() {
  renderFlashcardsDeck();
}

function resetFlashcardSearch() {
  const searchInput = document.getElementById('flashcardSearchInput');
  if (searchInput) searchInput.value = '';
  renderFlashcardsDeck();
}

function flipCard(cardEl) {
  if (!cardEl) return;
  cardEl.classList.toggle('flipped');
}

function flipAllFlashcards() {
  const cards = document.querySelectorAll('.flashcard-card-3d');
  if (!cards.length) return;
  
  const anyUnflipped = Array.from(cards).some(card => !card.classList.contains('flipped'));
  cards.forEach(card => {
    if (anyUnflipped) {
      card.classList.add('flipped');
    } else {
      card.classList.remove('flipped');
    }
  });
}

function shuffleCurrentFlashcards() {
  for (let i = currentFlashcardDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentFlashcardDeck[i], currentFlashcardDeck[j]] = [currentFlashcardDeck[j], currentFlashcardDeck[i]];
  }
  renderFlashcardsDeck();
}

function toggleMasteredCard(event, cardId) {
  if (event) event.stopPropagation(); // Don't flip card when clicking mastery button
  
  if (currentMasteredSet.has(cardId)) {
    currentMasteredSet.delete(cardId);
  } else {
    currentMasteredSet.add(cardId);
  }
  
  // Update button in place
  const card = document.getElementById(`card-${cardId}`);
  if (card) {
    const btn = card.querySelector('.flashcard-master-btn');
    if (btn) {
      const isMastered = currentMasteredSet.has(cardId);
      btn.className = `flashcard-master-btn ${isMastered ? 'mastered' : ''}`;
      btn.innerHTML = `<i class="fa-solid ${isMastered ? 'fa-check-circle' : 'fa-circle'}"></i> ${isMastered ? 'Mastered' : 'Mark Mastered'}`;
    }
  }
}

/* ==========================================================================
   LIVE WEBINARS INTERACTIVE SUITE LOGIC
   ========================================================================== */

function filterWebinars(category, buttonEl) {
  // Update button active state
  document.querySelectorAll('.webinar-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (buttonEl) buttonEl.classList.add('active');

  const cards = document.querySelectorAll('.webinar-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-cat');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function registerWebinar(webinarTitle) {
  triggerConfetti();
  alert(`🎉 Registration Confirmed!\n\nWebinar: "${webinarTitle}"\nAttendee: ${appState.user.name}\n\nLive Zoom & Google Meet access link has been sent to: ${appState.user.email}`);
}

/* ==========================================================================
   ACADEMIC PROJECT GUIDANCE ENGINE
   ========================================================================== */

function openProjectGuidanceModal(projectTitle = 'Academic Project Guidance') {
  const titleInput = document.getElementById('guidanceProjectTitle');
  const nameInput = document.getElementById('guidanceStudentName');
  const phoneInput = document.getElementById('guidanceStudentPhone');

  if (titleInput) titleInput.value = projectTitle;
  if (nameInput && !nameInput.value) nameInput.value = appState.user.name || '';
  if (phoneInput && !phoneInput.value) phoneInput.value = appState.user.phone || '';

  openModal('projectGuidanceModal');
}

function submitProjectGuidanceRequest(e) {
  if (e) e.preventDefault();

  const title = document.getElementById('guidanceProjectTitle')?.value || 'Academic Project';
  const name = document.getElementById('guidanceStudentName')?.value || 'Student';
  const phone = document.getElementById('guidanceStudentPhone')?.value || '+91 9080087187';
  const branch = document.getElementById('guidanceBranch')?.value || 'B.Tech CSE';
  const type = document.getElementById('guidanceType')?.value || 'Major Project';

  triggerConfetti();
  closeModal('projectGuidanceModal');

  alert(`🎓 Project Guidance Request Registered!\n\nCandidate: ${name} (${phone})\nBranch: ${branch}\nTopic: "${title}"\nType: ${type}\n\nOur Senior Academic Technical Mentor will connect with you within 24 hours to schedule your IEEE synopsis & code walkthrough.`);
}

function filterDeptTech(category, btnEl) {
  document.querySelectorAll('.dept-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  const cards = document.querySelectorAll('.dept-tech-card');
  cards.forEach(card => {
    const cat = card.getAttribute('data-category');
    if (category === 'all' || cat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function handleProjectSupportSubmit(e) {
  if (e) e.preventDefault();

  const name = document.getElementById('suppFullName')?.value || 'Student';
  const email = document.getElementById('suppEmail')?.value || '';
  const dept = document.getElementById('suppDeptDomain')?.value || 'Engineering';
  const desc = document.getElementById('suppDescription')?.value || '';

  triggerConfetti();

  const form = document.getElementById('academicProjectSupportForm');
  if (form) form.reset();

  alert(`🚀 Project Support Request Submitted!\n\nThank you, ${name}!\nWe have received your project inquiry for: ${dept}.\nOur Senior Technical Project Lead will contact you at ${email} within 24 hours with IEEE topic recommendations and a custom development blueprint.`);
}

// --- ENROLL VIA WHATSAPP HANDLER ---
function enrollViaWhatsApp(courseOrBtn) {
  let courseName = 'InfySkill Training Course';
  if (typeof courseOrBtn === 'string') {
    courseName = courseOrBtn;
  } else if (courseOrBtn && courseOrBtn.closest) {
    const card = courseOrBtn.closest('.course-card-premium');
    if (card) {
      const titleEl = card.querySelector('.course-title-text');
      if (titleEl) courseName = titleEl.innerText.trim();
    }
  }
  const phone = '919080087187';
  const message = encodeURIComponent(`Hello InfySkill EduTech, I want to enroll in the "${courseName}" course. Please share the syllabus, upcoming batch timings, and enrollment details.`);
  const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
  window.open(whatsappUrl, '_blank');
}

/* ==========================================================================
   OFFICIAL COURSE DETAILS & LESSONS SYLLABUS DATABASE (ALL 26 COURSES)
   ========================================================================== */

let currentSelectedCourse = null;

const coursesDetailedSyllabus = {
  python: {
    title: "Python Programming Language",
    category: "Programming & Core Tech",
    badge: '<i class="fa-brands fa-python"></i> Python Core',
    duration: "8 Weeks • 40+ Hours",
    level: "Beginner to Industry Pro",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master modern Python 3.12 from foundational syntax to advanced object-oriented design, functional programming, memory management, and asynchronous automation. Build scalable scripts and REST API services ready for tech interviews.",
    lessons: [
      { num: "Module 1", title: "Python Environment & Syntax Essentials", duration: "6 Hours • 4 Labs", topics: ["Python 3.12 Architecture & Virtual Environments", "Dynamic Typing, Primitive Data Types & Operators", "Memory References, Immutability & Garbage Collection", "Input/Output Formatting, F-Strings & Shell Execution"] },
      { num: "Module 2", title: "Control Flow & Complex Data Structures", duration: "8 Hours • 5 Labs", topics: ["Conditional Branching & Pattern Matching (match-case)", "While/For Loops, Loop Else & Iteration Protocols", "Lists, Tuples, Sets, Dictionaries & Nested Structures", "List, Dict, & Set Comprehensions with Conditional Filtering"] },
      { num: "Module 3", title: "Modular Functions, Closures & Decorators", duration: "7 Hours • 4 Labs", topics: ["Positional, Keyword, *args & **kwargs Parameters", "First-Class Functions, Scope (LEGB) & Lambda Expressions", "Function Decorators with Arguments & Practical Logging", "Generators, Yield Expressions & Memory-Efficient Streaming"] },
      { num: "Module 4", title: "Object-Oriented Programming (OOP) Deep Dive", duration: "8 Hours • 6 Labs", topics: ["Classes, Constructors (__init__), & Instance State", "Class Methods (@classmethod) vs Static Methods (@staticmethod)", "Encapsulation, Private Attributes & @property Decorators", "Multiple Inheritance, MRO (Method Resolution Order) & Polymorphism"] },
      { num: "Module 5", title: "File Handling, JSON & Robust Exception Handling", duration: "6 Hours • 4 Labs", topics: ["Custom Exception Hierarchies & Context Managers (with)", "File I/O: Binary, CSV, Text & JSON Serialization", "Regular Expressions (re module) & Text Parsing", "Logging Frameworks & Unit Testing with PyTest"] },
      { num: "Module 6", title: "REST APIs, Multithreading & Capstone Project", duration: "9 Hours • 5 Labs", topics: ["Asynchronous Programming with AsyncIO & Aiohttp", "Building Fast REST APIs with FastAPI & Pydantic", "Multi-threading vs Multi-processing in Python", "Complete Enterprise Candidate Evaluation Engine Capstone"] }
    ],
    capstone: "Autonomous Resume Parser & Candidate Evaluation Engine: Parses multi-format resumes, extracts technical skills via NLP, and generates candidate scoring with a live FastAPI backend.",
    skills: ["Python 3.12", "FastAPI", "PyTest", "OOP Design", "AsyncIO", "JSON/CSV", "Git", "Regex"]
  },

  java: {
    title: "Java Programming Language",
    category: "Programming & Enterprise",
    badge: '<i class="fa-brands fa-java"></i> Java Enterprise',
    duration: "10 Weeks • 50+ Hours",
    level: "Beginner to Enterprise Pro",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Deep dive into Core Java 21, JVM architecture, thread safety, Collections Framework, Stream API, and Spring Boot enterprise development for high-performance distributed backends.",
    lessons: [
      { num: "Module 1", title: "JVM Architecture & Java 21 Basics", duration: "7 Hours • 4 Labs", topics: ["JVM Internals, ClassLoader, JIT Compiler & Garbage Collection", "Primitive Types, Operators, Type Casting & Memory Stacks", "Control Flow, Enhanced Switch Expressions & Scopes", "Object Memory Allocation in Stack vs Heap"] },
      { num: "Module 2", title: "OOP Mastery & SOLID Design Principles", duration: "9 Hours • 6 Labs", topics: ["Classes, Objects, Constructors & Initialization Blocks", "Encapsulation, Access Modifiers & Package Structuring", "Inheritance, Abstract Classes & Interface Default Methods", "Polymorphism, Method Overriding & SOLID Architectural Patterns"] },
      { num: "Module 3", title: "Collections Framework & Generics", duration: "9 Hours • 5 Labs", topics: ["List Hierarchy: ArrayList vs LinkedList vs Vector", "Set Hierarchy: HashSet, LinkedHashSet & TreeSet Comparator", "Map Hierarchy: HashMap Internals, ConcurrentHashMap & TreeMap", "Generics, Wildcards (? extends / ? super) & Type Safety"] },
      { num: "Module 4", title: "Stream API, Lambdas & Functional Interfaces", duration: "8 Hours • 5 Labs", topics: ["Built-in Functional Interfaces (Predicate, Function, Consumer)", "Stream Creation, Intermediate Operations (filter, map, flatMap)", "Terminal Operations (collect, reduce, groupingBy)", "Parallel Streams, Optional Class & Modern Date-Time API"] },
      { num: "Module 5", title: "Multithreading, Concurrency & Exception Handling", duration: "9 Hours • 6 Labs", topics: ["Checked vs Unchecked Exceptions & Custom Exceptions", "Thread Lifecycle, Runnable vs Callable & Future", "Synchronization, Deadlocks, Locks & Atomic Variables", "ExecutorService, Thread Pools & Virtual Threads in Java 21"] },
      { num: "Module 6", title: "JDBC, Spring Boot 3 & Capstone Architecture", duration: "10 Hours • 6 Labs", topics: ["JDBC Connection Pooling, Statements & PreparedStatements", "Spring Boot RESTful Controllers, Dependency Injection & JPA", "Hibernate ORM Entity Mappings & PostgreSQL Integration", "Distributed Banking Ledger & Secure Transaction API Capstone"] }
    ],
    capstone: "Distributed Core Banking Transaction Gateway: High-concurrency microservice with Spring Boot 3, JPA, PostgreSQL, multi-threaded fraud verification, and JWT security.",
    skills: ["Java 21", "Spring Boot 3", "Hibernate", "Collections", "Multithreading", "PostgreSQL", "JUnit 5", "Maven"]
  },

  ml: {
    title: "Machine Learning Using Python",
    category: "AI & Machine Learning",
    badge: '<i class="fa-solid fa-brain"></i> Machine Learning',
    duration: "10 Weeks • 48 Hours",
    level: "Intermediate to Advanced",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master modern statistical machine learning pipelines from raw data wrangling to supervised classification, regression, clustering, hyperparameter optimization, and cloud model serving.",
    lessons: [
      { num: "Module 1", title: "Scientific Computing with NumPy & Pandas", duration: "8 Hours • 5 Labs", topics: ["N-Dimensional NumPy Arrays, Broadcasting & Linear Algebra", "Pandas DataFrames, Series, Indexing & Aggregations", "Handling Missing Data, Outliers & Duplicates", "Advanced Matplotlib & Seaborn Statistical Plotting"] },
      { num: "Module 2", title: "Feature Engineering & Data Preprocessing", duration: "7 Hours • 4 Labs", topics: ["One-Hot Encoding, Label Encoding & Ordinal Mappings", "StandardScaler vs MinMaxScaler vs RobustScaler Normalization", "Dimensionality Reduction with PCA (Principal Component Analysis)", "Train-Test Split Strategies, Stratification & K-Fold Validation"] },
      { num: "Module 3", title: "Supervised Learning: Regression & Classification", duration: "9 Hours • 6 Labs", topics: ["Linear Regression, Cost Functions (MSE) & Gradient Descent", "Logistic Regression, Sigmoid Function & Decision Boundaries", "K-Nearest Neighbors (KNN) & Distance Metrics", "Support Vector Machines (SVM) with Kernel Tricks (RBF, Poly)"] },
      { num: "Module 4", title: "Tree Models, Ensembles & Boosting", duration: "9 Hours • 5 Labs", topics: ["Decision Trees, Information Gain, Gini Impurity & Pruning", "Random Forest Ensembles & Out-of-Bag (OOB) Evaluation", "Gradient Boosting (GBM), XGBoost & LightGBM Architectures", "Feature Importance Analysis & SHAP Interpretability"] },
      { num: "Module 5", title: "Unsupervised Learning & Clustering", duration: "7 Hours • 4 Labs", topics: ["K-Means Clustering & Elbow Method Inertia Calculation", "Hierarchical Agglomerative Clustering & Dendrograms", "DBSCAN Density-Based Spatial Clustering", "Anomaly Detection & Isolation Forests"] },
      { num: "Module 6", title: "Model Evaluation, Pipeline & Production Serving", duration: "8 Hours • 5 Labs", topics: ["Precision, Recall, F1-Score, ROC-AUC Curves & Confusion Matrix", "Scikit-Learn Pipeline & ColumnTransformer Architectures", "Hyperparameter Search: GridSearchCV vs RandomizedSearchCV", "Deploying Real-Time Predictive Inference Microservices with FastAPI"] }
    ],
    capstone: "Real-Time Loan Default Risk & Credit Scoring Predictor: Production ML pipeline trained on 100k+ records with XGBoost, cross-validation, and Streamlit prediction dashboard.",
    skills: ["Scikit-Learn", "NumPy", "Pandas", "XGBoost", "FastAPI", "Seaborn", "Model Tuning", "MLflow"]
  },

  mysql: {
    title: "MySQL Database Administration",
    category: "Database & Backend",
    badge: '<i class="fa-solid fa-database"></i> Database Systems',
    duration: "6 Weeks • 30 Hours",
    level: "Beginner to Database Pro",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master relational schema design, SQL DDL/DML, multi-table joins, subqueries, indexing performance, stored procedures, triggers, views, and ACID transaction isolation.",
    lessons: [
      { num: "Module 1", title: "RDBMS Concepts & SQL Fundamentals", duration: "5 Hours • 4 Labs", topics: ["Relational Database Theory, Tables, Primary & Foreign Keys", "SQL Data Types, Nullability & Constraints (Unique, Check, Default)", "DDL: CREATE, ALTER, DROP, TRUNCATE Schemas & Tables", "DML: INSERT, UPDATE, DELETE Operations with Safe Checks"] },
      { num: "Module 2", title: "Advanced Querying, Filtering & Aggregations", duration: "5 Hours • 4 Labs", topics: ["SELECT Clauses, WHERE Conditions, LIKE, BETWEEN, IN", "ORDER BY, LIMIT, OFFSET & Pagination Optimization", "Aggregate Functions: COUNT, SUM, AVG, MIN, MAX", "GROUP BY, HAVING Clauses & Multi-Level Grouping"] },
      { num: "Module 3", title: "Multi-Table Relational Joins & Set Operations", duration: "6 Hours • 5 Labs", topics: ["INNER JOIN, LEFT OUTER JOIN, RIGHT OUTER JOIN", "FULL OUTER JOIN Emulation & CROSS JOINS", "Self Joins & Hierarchical Employee-Manager Trees", "UNION, UNION ALL, INTERSECT & Subqueries (Correlated vs Scalar)"] },
      { num: "Module 4", title: "Indexing, Query Optimization & Execution Plans", duration: "5 Hours • 4 Labs", topics: ["B-Tree Indexing Internals, Clustered vs Non-Clustered Indexes", "Composite Indexes & Covering Indexes for Speed", "Analyzing Slow Queries with EXPLAIN & EXPLAIN ANALYZE", "Database Normalization (1NF, 2NF, 3NF, BCNF) & Denormalization"] },
      { num: "Module 5", title: "Stored Procedures, Functions, Triggers & Views", duration: "5 Hours • 4 Labs", topics: ["Creating Stored Procedures with IN, OUT, INOUT Parameters", "User-Defined Deterministic Functions", "BEFORE/AFTER INSERT, UPDATE, DELETE Audit Triggers", "Virtual Views & Updatable Materialized Views"] },
      { num: "Module 6", title: "ACID Transactions, Locking & Backup Recovery", duration: "4 Hours • 3 Labs", topics: ["ACID Properties: Atomicity, Consistency, Isolation, Durability", "Transaction Isolation Levels (Read Uncommitted to Serializable)", "Row-Level vs Table-Level Locking & Deadlock Handling", "Database Backup Strategies: mysqldump, Binary Logs & Replication"] }
    ],
    capstone: "Enterprise Multi-Tenant E-Commerce Inventory & Order Ledger: Complete relational database schema with ACID transactions, audit triggers, composite indexing, and partition scaling.",
    skills: ["MySQL 8", "SQL DDL/DML", "Relational Joins", "B-Tree Indexes", "Stored Procs", "ACID", "EXPLAIN", "Normalization"]
  },

  mern: {
    title: "MERN Stack Web Development",
    category: "Full-Stack Development",
    badge: '<i class="fa-brands fa-react"></i> Full-Stack MERN',
    duration: "12 Weeks • 60+ Hours",
    level: "Intermediate to Industry Ready",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Build modern end-to-end full-stack web applications using MongoDB NoSQL databases, Express.js micro-framework, React 19 interactive frontend, and scalable Node.js runtime environments.",
    lessons: [
      { num: "Module 1", title: "Node.js Architecture & Asynchronous Runtime", duration: "8 Hours • 5 Labs", topics: ["Node.js Event Loop, Libuv & Non-Blocking I/O Model", "CommonJS vs ES Modules (import/export)", "File System (fs), Path, Events & Stream Modules", "NPM Package Management, Scripts & Environment Variables"] },
      { num: "Module 2", title: "Express.js RESTful API Backend Architecture", duration: "9 Hours • 6 Labs", topics: ["Express Routing, Request/Response Lifecycle & Status Codes", "Custom Middleware Creation, Error-Handling Middleware & CORS", "Request Body Parsing, Validation with Joi/Zod", "RESTful CRUD API Design for Resources"] },
      { num: "Module 3", title: "MongoDB NoSQL Database & Mongoose ODM", duration: "9 Hours • 6 Labs", topics: ["NoSQL Document Model, Collections & BSON Format", "Mongoose Schemas, Models & Field Validations", "Relationships via populate(), Embedding vs Referencing", "MongoDB Aggregation Pipeline ($match, $group, $project, $lookup)"] },
      { num: "Module 4", title: "Authentication, Security & JWT Tokens", duration: "8 Hours • 5 Labs", topics: ["Password Hashing with Bcrypt & Salt Rounds", "JSON Web Token (JWT) Generation, Verification & Refresh Tokens", "Protected Route Middleware & Role-Based Access Control (RBAC)", "Security Best Practices: Helmet, Rate Limiting & Mongo Sanitize"] },
      { num: "Module 5", title: "React 19 Frontend SPA & Modern Hooks", duration: "12 Hours • 8 Labs", topics: ["Component Architecture, Props, JSX & State Management", "Core Hooks: useState, useEffect, useContext, useMemo, useCallback", "React Router DOM v6 Navigation, Nested & Protected Routes", "Axios Interceptors & Async Data Fetching State"] },
      { num: "Module 6", title: "Global State, Redux/Zustand & Cloud Deployment", duration: "14 Hours • 8 Labs", topics: ["Global State Management with Redux Toolkit or Zustand", "Form Handling with React Hook Form & Client Validation", "Building Responsive UI with Modern CSS / Tailwind Tokens", "Containerizing with Docker & Full CI/CD Deployment to Render & Vercel"] }
    ],
    capstone: "Full-Featured SaaS Collaborative Workspace & Project Management Suite: Real-time board management, JWT authentication, MongoDB aggregations, and responsive React 19 UI.",
    skills: ["MongoDB", "Express.js", "React 19", "Node.js", "JWT Auth", "Redux Toolkit", "Mongoose", "REST APIs"]
  },

  datascience: {
    title: "Data Science & Advanced Analytics",
    category: "AI & Data Science",
    badge: '<i class="fa-solid fa-chart-line"></i> Data Science',
    duration: "10 Weeks • 48 Hours",
    level: "Beginner to Advanced",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master statistical modeling, predictive algorithms, exploratory data visualization, hypothesis testing, and actionable business intelligence using Python, Pandas, and interactive analytics tools.",
    lessons: [
      { num: "Module 1", title: "Statistical Foundations & Probability Distributions", duration: "8 Hours • 4 Labs", topics: ["Descriptive Statistics: Mean, Median, Variance, Skewness, Kurtosis", "Probability Distributions: Normal, Binomial, Poisson & Student's t", "Central Limit Theorem & Confidence Intervals", "Hypothesis Testing: T-Tests, Z-Tests, Chi-Square & ANOVA"] },
      { num: "Module 2", title: "Data Wrangling & Cleaning with Pandas", duration: "8 Hours • 5 Labs", topics: ["Multi-Index DataFrames, Reshaping & Pivot Tables", "Handling Missing Values, Imputation Techniques & Data Casting", "Merging, Joining & Concatenating Diverse Datasets", "DateTime Series Indexing, Rolling Windows & Time Shifting"] },
      { num: "Module 3", title: "Exploratory Data Analysis (EDA) & Storytelling", duration: "8 Hours • 5 Labs", topics: ["Univariate, Bivariate & Multivariate Feature Exploration", "Correlation Heatmaps, Pairplots & Boxplot Outlier Detection", "Interactive Visualizations with Plotly & Dashboards", "Data Storytelling & Executive Summary Synthesis"] },
      { num: "Module 4", title: "Predictive Statistical Modeling & Regression", duration: "8 Hours • 5 Labs", topics: ["Ordinary Least Squares (OLS) & Multiple Linear Regression", "Residual Analysis, Homoscedasticity & Multicollinearity (VIF)", "Ridge (L2) & Lasso (L1) Regularization for Feature Selection", "Logistic Regression for Binary & Multiclass Classification"] },
      { num: "Module 5", title: "Unsupervised Segmentation & Customer Insights", duration: "8 Hours • 4 Labs", topics: ["RFM (Recency, Frequency, Monetary) Customer Segmentation", "K-Means Clustering & Silhouette Score Optimization", "Market Basket Analysis & Apriori Association Rules", "Principal Component Analysis (PCA) for Dimensionality Reduction"] },
      { num: "Module 6", title: "Big Data Processing, SQL & Production Dashboards", duration: "8 Hours • 5 Labs", topics: ["SQL Analytics Queries, Window Functions (ROW_NUMBER, RANK)", "Introduction to Distributed Computing with PySpark", "Building Interactive BI Dashboards with Streamlit", "End-to-End Enterprise Customer Churn Analysis Capstone"] }
    ],
    capstone: "Customer Lifetime Value (CLV) & Churn Prediction Dashboard: Predictive modeling on telecom customer behavior with RFM segmentation, XGBoost classification, and live Streamlit dashboard.",
    skills: ["Python", "Pandas", "Plotly", "Statistical Testing", "SQL Window Functions", "Scikit-Learn", "Streamlit", "EDA"]
  },

  ai: {
    title: "Artificial Intelligence & Autonomous Systems",
    category: "AI & Machine Learning",
    badge: '<i class="fa-solid fa-robot"></i> Artificial Intelligence',
    duration: "10 Weeks • 48 Hours",
    level: "Intermediate to Advanced",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Explore the theoretical foundations and hands-on implementation of Artificial Intelligence, including heuristic search algorithms, game trees, probabilistic reasoning, NLP, and modern autonomous AI agents.",
    lessons: [
      { num: "Module 1", title: "AI Fundamentals & Intelligent Agent Architecture", duration: "7 Hours • 4 Labs", topics: ["History of AI, Turing Test & Strong vs Weak AI", "Structure of Intelligent Agents (PEAS Descriptions)", "Deterministic vs Stochastic, Observable vs Partially Observable Worlds", "State Space Representation & Problem Formulation"] },
      { num: "Module 2", title: "Classical Search Algorithms & Heuristics", duration: "8 Hours • 5 Labs", topics: ["Uninformed Search: Breadth-First (BFS) & Depth-First (DFS)", "Informed Search: Greedy Best-First & A* Algorithm Heuristics", "Admissibility & Consistency of Heuristic Functions", "Constraint Satisfaction Problems (CSP) & Backtracking Search"] },
      { num: "Module 3", title: "Adversarial Search & Game Playing", duration: "8 Hours • 5 Labs", topics: ["Minimax Algorithm in Two-Player Zero-Sum Games", "Alpha-Beta Pruning Optimization & Performance Gains", "Evaluation Functions & Horizon Effects", "Game AI: Building an Autonomous Chess/Tic-Tac-Toe Engine"] },
      { num: "Module 4", title: "Knowledge Representation & Logical Inference", duration: "8 Hours • 4 Labs", topics: ["Propositional Logic, Truth Tables & Validity", "First-Order Predicate Logic (FOL) & Quantifiers", "Forward Chaining, Backward Chaining & Resolution Proofs", "Ontologies, Knowledge Graphs & Semantic Networks"] },
      { num: "Module 5", title: "Probabilistic Reasoning & Bayesian Networks", duration: "8 Hours • 4 Labs", topics: ["Probability Axioms, Prior & Conditional Probabilities", "Bayes' Theorem & Bayesian Belief Networks", "Markov Decision Processes (MDP) & Bellman Equation", "Introduction to Q-Learning & Reinforcement Learning"] },
      { num: "Module 6", title: "NLP, Computer Vision & Autonomous Agent Capstone", duration: "9 Hours • 5 Labs", topics: ["Text Tokenization, Lemmatization & TF-IDF Embeddings", "Image Feature Extraction & OpenCV Computer Vision Basics", "Building Multi-Agent Goal-Directed Systems", "Autonomous Healthcare Diagnostic Assistant Capstone"] }
    ],
    capstone: "Autonomous Multi-Agent Healthcare Diagnostic Triage System: Evaluates patient symptoms, calculates Bayesian probabilities, and generates recommended clinical pathways.",
    skills: ["A* Algorithm", "Minimax", "Bayesian Networks", "Python", "NLP", "OpenCV", "Q-Learning", "Logic Engines"]
  },

  cloud: {
    title: "Cloud Computing (AWS / Azure Infrastructure)",
    category: "Cloud & DevOps",
    badge: '<i class="fa-brands fa-aws"></i> AWS Cloud',
    duration: "8 Weeks • 40 Hours",
    level: "Beginner to Solutions Architect",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master enterprise cloud architecture on Amazon Web Services (AWS). Learn VPC networking, EC2 compute scaling, S3 storage, serverless Lambda execution, IAM security governance, and multi-tier cloud deployments.",
    lessons: [
      { num: "Module 1", title: "Cloud Fundamentals & AWS Global Infrastructure", duration: "6 Hours • 3 Labs", topics: ["Cloud Service Models: IaaS, PaaS, SaaS Overview", "AWS Global Infrastructure: Regions, Availability Zones & Edge Locations", "AWS Management Console, AWS CLI Setup & CloudShell", "AWS Shared Responsibility Model & Security Principles"] },
      { num: "Module 2", title: "IAM Identity & Security Governance", duration: "6 Hours • 4 Labs", topics: ["IAM Users, Groups, Roles & Custom JSON Policies", "Multi-Factor Authentication (MFA) & Root Account Hardening", "Least Privilege Principle & Role Assumption for EC2", "AWS CloudTrail Auditing & AWS Config Compliance"] },
      { num: "Module 3", title: "Amazon EC2 Compute & Block Storage (EBS)", duration: "7 Hours • 5 Labs", topics: ["EC2 Instance Types, Sizing & AMIs (Amazon Machine Images)", "SSH Key Pairs & UserData Bash Bootstrap Automation", "Elastic Block Store (EBS) Volumes, IOPS & Snapshots", "Elastic IP Addresses & Elastic File System (EFS) Sharing"] },
      { num: "Module 4", title: "VPC Virtual Private Cloud Networking", duration: "8 Hours • 5 Labs", topics: ["Custom VPC Creation, CIDR Blocks & Subnetting", "Public vs Private Subnets & Route Tables", "Internet Gateways (IGW) & NAT Gateways for Secure Egress", "Security Groups (Stateful) vs Network ACLs (Stateless)"] },
      { num: "Module 5", title: "Scalability: Auto Scaling, Load Balancers & S3", duration: "7 Hours • 4 Labs", topics: ["Application Load Balancer (ALB) vs Network Load Balancer (NLB)", "Target Groups, Health Checks & SSL/TLS Offloading", "Auto Scaling Groups (ASG) with Dynamic Scaling Policies", "Amazon S3 Buckets, Lifecycle Policies, Versioning & Static Web Hosting"] },
      { num: "Module 6", title: "Serverless (Lambda, API GW) & Cloud Architecture Capstone", duration: "6 Hours • 4 Labs", topics: ["AWS Lambda Serverless Functions & Event Triggers", "Amazon API Gateway REST Integration", "Amazon RDS Multi-AZ Relational Databases (PostgreSQL)", "High-Availability Multi-Tier Web Application Capstone on AWS"] }
    ],
    capstone: "High-Availability Multi-Tier Web Application Infrastructure: Deploys auto-scaled web tiers behind an ALB across multiple AZs with private RDS database and S3 static media storage.",
    skills: ["AWS EC2", "AWS VPC", "AWS S3", "IAM", "Lambda", "ALB", "Auto Scaling", "CloudWatch"]
  },

  cybersecurity: {
    title: "Ethical Hacking & Cyber Defense",
    category: "Cybersecurity",
    badge: '<i class="fa-solid fa-shield-halved"></i> Cybersecurity',
    duration: "10 Weeks • 48 Hours",
    level: "Beginner to Certified Ethical Hacker",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master ethical penetration testing, network reconnaissance, vulnerability assessment, web exploitation (OWASP Top 10), Metasploit payload delivery, cryptography, and enterprise defense hardening.",
    lessons: [
      { num: "Module 1", title: "Cybersecurity Fundamentals & Legal Frameworks", duration: "6 Hours • 3 Labs", topics: ["CIA Triad (Confidentiality, Integrity, Availability)", "Types of Hackers, Threat Actors & Legal Ethics (Cyber Law)", "TCP/IP Networking, Port Protocols & Packet Anatomy", "Kali Linux Setup & Essential Terminal Toolchains"] },
      { num: "Module 2", title: "Passive & Active Reconnaissance (Footprinting)", duration: "8 Hours • 5 Labs", topics: ["OSINT: WHOIS, DNS Enumeration, Shodan & Google Dorking", "Active Network Scanning with Nmap: SYN, TCP Connect, UDP", "Service Version Detection & OS Fingerprinting", "Vulnerability Scanning with OpenVAS / Nessus"] },
      { num: "Module 3", title: "Network Sniffing & Man-in-the-Middle (MITM)", duration: "7 Hours • 4 Labs", topics: ["Wireshark Packet Capture & Protocol Analysis", "ARP Poisoning, Spoofing & DNS Hijacking with Bettercap", "SSL/TLS Stripping & Secure Communication Vulnerabilities", "Defenses: Dynamic ARP Inspection & Port Security"] },
      { num: "Module 4", title: "Web Application Pentesting (OWASP Top 10)", duration: "10 Hours • 7 Labs", topics: ["Burp Suite Proxy, Repeater & Intruder Automation", "SQL Injection (SQLi): Union-Based, Blind & Automated with SQLmap", "Cross-Site Scripting (XSS): Stored, Reflected & DOM-Based", "Broken Authentication, Session Hijacking & CSRF Exploitation"] },
      { num: "Module 5", title: "System Exploitation & Post-Exploitation", duration: "9 Hours • 6 Labs", topics: ["Metasploit Framework: Exploits, Payloads, Encoders & Listeners", "Creating Custom Payloads with Msfvenom", "Linux & Windows Privilege Escalation Techniques", "Maintaining Access: Meterpreter Persistence & Backdoors"] },
      { num: "Module 6", title: "Cryptography, Incident Response & VAPT Capstone", duration: "8 Hours • 5 Labs", topics: ["Symmetric (AES) vs Asymmetric (RSA) Cryptography & Hashes", "Password Cracking with John the Ripper & Hashcat", "Security Operations Center (SOC) Basics & Incident Triage", "Comprehensive VAPT Security Audit & Pentest Report Capstone"] }
    ],
    capstone: "Enterprise Web Portal Vulnerability Assessment & Penetration Test (VAPT): Full security audit report documenting 8 critical vulnerabilities, remediation steps, and executive risk summary.",
    skills: ["Kali Linux", "Wireshark", "Burp Suite", "Nmap", "Metasploit", "OWASP Top 10", "SQLi", "Cryptography"]
  },

  frontend: {
    title: "Front-End Web Development",
    category: "Web Development",
    badge: '<i class="fa-solid fa-code"></i> Frontend Engineering',
    duration: "8 Weeks • 40 Hours",
    level: "Beginner to Frontend Specialist",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master modern semantic HTML5, CSS3 styling techniques (Flexbox, Grid, CSS Variables), responsive mobile-first UI development, and modern JavaScript ES6+ interactive DOM manipulation.",
    lessons: [
      { num: "Module 1", title: "HTML5 Semantic Architecture & Accessibility", duration: "6 Hours • 4 Labs", topics: ["HTML5 Semantic Tags (<header>, <nav>, <main>, <section>, <article>)", "Forms, Input Types, Client Validation & Accessibility (a11y)", "Media Elements: SVG Vectors, Audio, Video & Canvas", "SEO Meta Tags, OpenGraph & Clean Page Structuring"] },
      { num: "Module 2", title: "CSS3 Typography, Colors & Box Model Mastery", duration: "7 Hours • 5 Labs", topics: ["CSS Specificity, Inheritance & Cascade Rules", "Box Model: Content, Padding, Border, Margin & Box-Sizing", "Modern Typography, Web Fonts & Responsive Rem/Em Units", "CSS Variables (Custom Properties) & Dark/Light Theme Switching"] },
      { num: "Module 3", title: "Modern Layouts: Flexbox & CSS Grid", duration: "8 Hours • 6 Labs", topics: ["Flexbox: Main vs Cross Axis, flex-direction, justify, align", "Flex Grow, Shrink, Basis & Nested Flex Layouts", "CSS Grid: grid-template-columns, fr units, minmax(), auto-fit", "Grid Areas & Building Complex Dashboard Wireframes"] },
      { num: "Module 4", title: "Responsive Web Design & Micro-Animations", duration: "6 Hours • 4 Labs", topics: ["Mobile-First Media Queries & Breakpoint Strategy", "Fluid Typography with clamp(), calc() & Viewport Units", "CSS Transitions, Transforms (2D/3D) & Keyframe Animations", "Glassmorphism, Box-Shadows & Premium UI Polish"] },
      { num: "Module 5", title: "JavaScript ES6+ & Dynamic DOM Manipulation", duration: "7 Hours • 5 Labs", topics: ["ES6 Variables (let, const), Arrow Functions & Template Literals", "DOM Querying, Traversal, ClassList & Dynamic Style Injection", "Event Listeners, Event Bubbling & Delegation", "LocalStorage State Persistence & Theme Toggles"] },
      { num: "Module 6", title: "Asynchronous APIs & SaaS Portfolio Capstone", duration: "6 Hours • 4 Labs", topics: ["Promises, Async/Await & Fetch API Data Consumption", "Rendering Dynamic Card Grids from JSON Payloads", "Client-Side Search, Filter & Debouncing", "Complete Responsive SaaS Landing Page Capstone"] }
    ],
    capstone: "Ultra-Responsive Modern SaaS Tech Platform Landing Page: Features interactive dark mode, sticky blur headers, dynamic pricing toggles, and live client-side search.",
    skills: ["HTML5", "CSS3", "JavaScript ES6", "Flexbox", "CSS Grid", "Responsive Design", "DOM API", "Figma to Code"]
  },

  uiux: {
    title: "UI/UX Design & Prototyping",
    category: "Design & Creative",
    badge: '<i class="fa-solid fa-palette"></i> UI/UX Design',
    duration: "8 Weeks • 40 Hours",
    level: "Beginner to Product Designer",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Learn the end-to-end product design process: user research, empathy mapping, wireframing, Figma design systems (Auto-Layout, Components, Tokens), interactive prototyping, and usability testing.",
    lessons: [
      { num: "Module 1", title: "Foundations of UX & Design Thinking", duration: "6 Hours • 3 Labs", topics: ["What is UI vs UX? The 5 Stages of Design Thinking", "User Research Methods: Interviews, Surveys & Competitive Audits", "Creating User Personas & Empathy Maps", "User Journey Mapping & Identifying Pain Points"] },
      { num: "Module 2", title: "Information Architecture & Wireframing", duration: "6 Hours • 4 Labs", topics: ["Information Architecture, Sitemaps & Navigation Hierarchies", "User Flows & Decision Tree Mapping", "Low-Fidelity Sketching & Paper Prototyping", "Digital Wireframing in Figma with Grids"] },
      { num: "Module 3", title: "Visual Design Principles & Design Systems", duration: "8 Hours • 5 Labs", topics: ["Color Theory, Accessible Contrast Ratios (WCAG) & 60-30-10 Rule", "Typography Hierarchies, Type Scales & Font Pairing", "Spacing Systems (8pt Grid) & Visual Hierarchy", "Creating Design Tokens: Colors, Typography, Elevation, Spacing"] },
      { num: "Module 4", title: "Figma Mastery: Auto-Layout & Component Sets", duration: "8 Hours • 6 Labs", topics: ["Figma Auto-Layout: Resizing, Padding, Gap & Min/Max Constraints", "Reusable Components, Props, Nested Instances & Variants", "Creating Complex Interactive UI Elements (Buttons, Inputs, Modals)", "Organizing Shared Team Libraries & Styles"] },
      { num: "Module 5", title: "Interactive Prototyping & Smart Animate", duration: "6 Hours • 4 Labs", topics: ["Connecting Screens with Transitions (Slide, Dissolve, Push)", "Smart Animate for Micro-Interactions (Toggles, Carousels)", "Overlays, Interactive Popups & Bottom Sheets", "Creating Realistic Mobile App Demos on Device Frames"] },
      { num: "Module 6", title: "Usability Testing & Design Case Study Capstone", duration: "6 Hours • 3 Labs", topics: ["Conducting Usability Testing Sessions & Heuristic Evaluations", "Iterating Based on User Feedback & Heatmaps", "Handoff to Developers: Specs, CSS Tokens & Asset Exporting", "Complete End-to-End Mobile App Case Study for Portfolio"] }
    ],
    capstone: "Complete Fintech & Wealth Management Mobile App UI/UX Case Study: Includes user personas, wireframes, full Figma design system with 50+ components, and interactive high-fidelity prototype.",
    skills: ["Figma", "Auto-Layout", "Design Systems", "Prototyping", "User Research", "Wireframing", "Micro-Interactions", "WCAG"]
  },

  finance: {
    title: "Corporate Finance & Valuation",
    category: "Business & Management",
    badge: '<i class="fa-solid fa-coins"></i> Finance & Valuation',
    duration: "8 Weeks • 36 Hours",
    level: "Beginner to Financial Analyst",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master financial statement analysis, corporate budgeting, DCF valuation, capital budgeting (NPV/IRR), ratio analysis, and financial modeling in Microsoft Excel.",
    lessons: [
      { num: "Module 1", title: "Financial Statements & Accounting Principles", duration: "6 Hours • 3 Labs", topics: ["Income Statement (P&L): Revenue, COGS, EBITDA, Net Income", "Balance Sheet: Assets, Liabilities & Shareholders' Equity", "Cash Flow Statement: Operating, Investing & Financing Cash Flows", "Interlinking the 3 Core Financial Statements in Excel"] },
      { num: "Module 2", title: "Financial Ratio & Performance Analysis", duration: "6 Hours • 4 Labs", topics: ["Liquidity Ratios: Current Ratio, Quick Ratio", "Profitability Ratios: Gross Margin, Net Margin, ROE, ROCE", "Leverage & Solvency: Debt-to-Equity, Interest Coverage", "DuPont Analysis & Efficiency Metrics (Asset Turnover, DIO, DSO)"] },
      { num: "Module 3", title: "Time Value of Money & Capital Budgeting", duration: "6 Hours • 4 Labs", topics: ["Time Value of Money: Present Value (PV) & Future Value (FV)", "Discounted Cash Flows & Discount Rates (WACC)", "Capital Budgeting: Net Present Value (NPV) & Internal Rate of Return (IRR)", "Payback Period & Profitability Index (PI) Calculations"] },
      { num: "Module 4", title: "Corporate Financial Modeling in MS Excel", duration: "7 Hours • 5 Labs", topics: ["Excel Financial Modeling Best Practices & Keyboard Shortcuts", "Building 3-Statement Forecast Models (Revenues & Costs)", "Working Capital Schedules & Depreciation / Debt Schedules", "Scenario & Sensitivity Analysis with Data Tables"] },
      { num: "Module 5", title: "Company Valuation Methodologies (DCF & Comps)", duration: "6 Hours • 4 Labs", topics: ["Discounted Cash Flow (DCF) Valuation: Unlevered Free Cash Flows", "Calculating Terminal Value (Gordon Growth vs Exit Multiple)", "Comparable Company Analysis (Trading Comps: P/E, EV/EBITDA)", "Precedent Transaction Valuation Methodologies"] },
      { num: "Module 6", title: "Capital Structure, Risk & Capstone Pitch", duration: "5 Hours • 3 Labs", topics: ["Cost of Capital: CAPM Model & Beta Calculation", "Optimal Capital Structure: Debt vs Equity Trade-Offs", "Corporate Mergers & Acquisitions (M&A) Overview", "Complete Equity Research & Valuation Pitch Model Capstone"] }
    ],
    capstone: "Complete 5-Year Equity Valuation & 3-Statement Financial Model for a Public Tech Company: DCF valuation with WACC sensitivity analysis and investment recommendation report.",
    skills: ["Financial Modeling", "MS Excel", "DCF Valuation", "Statement Analysis", "WACC", "Ratio Analysis", "NPV/IRR", "Forecasting"]
  },

  marketing: {
    title: "Digital Marketing & Growth",
    category: "Business & Marketing",
    badge: '<i class="fa-solid fa-bullhorn"></i> Digital Marketing',
    duration: "8 Weeks • 36 Hours",
    level: "Beginner to Growth Specialist",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master performance marketing, Search Engine Optimization (SEO), Google Ads (SEM), social media growth frameworks, email marketing funnels, and Google Analytics 4 (GA4) attribution.",
    lessons: [
      { num: "Module 1", title: "Digital Marketing Strategy & Customer Personas", duration: "5 Hours • 3 Labs", topics: ["Traditional vs Digital Marketing & Marketing Funnels (AIDA)", "Defining Target Audience, Buyer Personas & Value Proposition", "Customer Acquisition Cost (CAC) & Lifetime Value (LTV) Metrics", "Crafting Compelling Brand Messaging & Copywriting Basics"] },
      { num: "Module 2", title: "Search Engine Optimization (SEO) Mastery", duration: "7 Hours • 5 Labs", topics: ["How Search Engines Work: Crawling, Indexing & Ranking", "Keyword Research with Google Keyword Planner, Ahrefs & Semrush", "On-Page SEO: Title Tags, Meta Descriptions, Headers & URL Slugs", "Technical SEO: Site Speed, Mobile Usability, Robots.txt & XML Sitemaps", "Off-Page SEO: Link Building Strategies & Domain Authority"] },
      { num: "Module 3", title: "Google Ads (SEM) & Search Campaigns", duration: "7 Hours • 5 Labs", topics: ["Google Ads Account Structure: Campaigns, Ad Groups, Keywords", "Keyword Match Types (Broad, Phrase, Exact) & Negative Keywords", "Writing High-Converting Responsive Search Ads & Ad Assets", "Bidding Strategies (Target CPA, Target ROAS, Maximize Clicks)", "Conversion Tracking Setup with Google Tag Manager (GTM)"] },
      { num: "Module 4", title: "Social Media Marketing (Meta, LinkedIn, Instagram)", duration: "6 Hours • 4 Labs", topics: ["Meta Ads Manager: Campaign Objectives, Custom & Lookalike Audiences", "Ad Creatives, Carousel Ads, Video Ads & Reel Formats", "B2B Lead Generation Campaigns on LinkedIn Ads", "Organic Social Content Calendar & Community Engagement"] },
      { num: "Module 5", title: "Email Marketing & Automated Growth Funnels", duration: "5 Hours • 4 Labs", topics: ["Lead Magnets, Opt-In Forms & List Building Strategies", "Email Marketing Tools (Mailchimp, Brevo) & Segmentation", "Automated Drip Sequences: Welcome Series, Cart Abandonment", "A/B Testing Subject Lines, Open Rates & Click-Through Rates (CTR)"] },
      { num: "Module 6", title: "Google Analytics 4 (GA4) & Omnichannel Capstone", duration: "6 Hours • 4 Labs", topics: ["Setting Up GA4 Properties, Data Streams & Events", "Audience Reports, Acquisition Channels & User Behavior Flows", "UTM Parameter Tracking & Multi-Channel Attribution Models", "Full Omnichannel Digital Campaign Strategy Capstone"] }
    ],
    capstone: "Full Omnichannel Product Launch & Lead Generation Campaign: Includes SEO keyword blueprint, Google Search Ad campaign setup, Meta Ads targeting funnel, and GA4 attribution model.",
    skills: ["SEO", "Google Ads", "Meta Ads", "Google Analytics 4", "Content Marketing", "GTM", "Email Funnels", "Copywriting"]
  },

  hr: {
    title: "Human Resource (HR) Management",
    category: "Business & Management",
    badge: '<i class="fa-solid fa-users"></i> HR Management',
    duration: "8 Weeks • 36 Hours",
    level: "Beginner to HR Professional",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master the full employee lifecycle: talent recruitment, ATS screening, structured behavioral interviewing, employee onboarding, labor law compliance, compensation structuring, and HR analytics.",
    lessons: [
      { num: "Module 1", title: "Strategic HR Management & Workforce Planning", duration: "5 Hours • 3 Labs", topics: ["Role of Modern HR: Strategic Partner vs Administrative Function", "Manpower Planning, Job Analysis & Job Description (JD) Design", "Competency Mapping & Skills Matrix Formulation", "Organizational Structure & Hierarchy Planning"] },
      { num: "Module 2", title: "Talent Acquisition, Sourcing & ATS Screening", duration: "7 Hours • 5 Labs", topics: ["Sourcing Channels: LinkedIn Recruiter, Job Portals, Campus Drives", "Boolean Search Operators & Active Candidate Headhunting", "Applicant Tracking Systems (ATS) & Resume Screening Protocols", "Employer Branding & Crafting Job Postings"] },
      { num: "Module 3", title: "Interviewing Techniques & Candidate Selection", duration: "6 Hours • 4 Labs", topics: ["Structured vs Unstructured Interviews & STAR Methodology", "Designing Technical & Cultural Fit Question Banks", "Background Verification (BGV) & Reference Checking Process", "Drafting Offer Letters, Salary Negotiation & Candidate Engagement"] },
      { num: "Module 4", title: "Onboarding, Training & Performance Management", duration: "6 Hours • 4 Labs", topics: ["Designing Seamless 30-60-90 Day Employee Onboarding Plans", "Training Need Analysis (TNA) & L&D Program Design", "Performance Appraisal Systems: OKRs, KPIs & 360-Degree Feedback", "Managing Underperformance & PIP (Performance Improvement Plans)"] },
      { num: "Module 5", title: "Compensation, Payroll & Labor Law Compliance", duration: "6 Hours • 4 Labs", topics: ["CTC Structuring: Basic, HRA, Allowances, PF, ESI & Gratuity", "Payroll Processing Workflow & Tax Deductions (TDS)", "Key Labor Laws: Factories Act, Industrial Disputes, POSH Policy", "Employee Grievance Redressal & Disciplinary Actions"] },
      { num: "Module 6", title: "HR Analytics, Retention & Capstone Strategy", duration: "6 Hours • 4 Labs", topics: ["HR Metrics: Attrition Rate, Time-to-Hire, Cost-per-Hire, eNPS", "Employee Engagement Strategies & Retention Roadmaps", "HR Information Systems (HRIS) & AI Tools in Modern HR", "Comprehensive Tech Startup Employee Handbook & HR Policy Capstone"] }
    ],
    capstone: "Complete Tech Startup HR Operations Framework: End-to-end employee handbook, talent acquisition recruitment funnel, POSH policy compliance guidelines, and HR analytics dashboard.",
    skills: ["Talent Sourcing", "ATS Tools", "Payroll CTC", "STAR Interviews", "Labor Laws", "Performance OKRs", "HR Analytics", "POSH"]
  },

  stock_market: {
    title: "Stock Market & Equity Trading",
    category: "Finance & Trading",
    badge: '<i class="fa-solid fa-arrow-trend-up"></i> Stock Trading',
    duration: "6 Weeks • 30 Hours",
    level: "Beginner to Active Trader",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master equity markets, candlestick price action, technical indicators, chart patterns, risk-to-reward management, options trading basics, and systematic trading strategies.",
    lessons: [
      { num: "Module 1", title: "Stock Market Structure & Capital Markets", duration: "5 Hours • 3 Labs", topics: ["Primary Market (IPOs) vs Secondary Market (NSE, BSE)", "Market Participants: Retail, DII, FII, Market Makers", "Order Types: Market, Limit, Stop-Loss, Bracket Orders", "Brokerage Accounts, Demat Mechanics & Trading Terminal Setup"] },
      { num: "Module 2", title: "Fundamental Analysis vs Technical Analysis", duration: "5 Hours • 3 Labs", topics: ["Qualitative & Quantitative Company Analysis", "Key Fundamental Ratios: P/E, P/B, EPS, Dividend Yield, Debt", "Understanding Market Capitalization & Sector Trends", "Core Assumptions & Philosophy of Technical Price Action"] },
      { num: "Module 3", title: "Candlestick Patterns & Price Action Dynamics", duration: "6 Hours • 4 Labs", topics: ["Anatomy of Candlesticks (Bullish, Bearish, Doji, Hammer)", "Reversal Patterns: Morning Star, Engulfing, Pin Bars", "Support & Resistance Levels, Trendlines & Channels", "Breakout Trading & False Breakout Confirmation"] },
      { num: "Module 4", title: "Technical Indicators & Moving Averages", duration: "5 Hours • 4 Labs", topics: ["Moving Averages: SMA, EMA & Golden/Death Cross Strategies", "RSI (Relative Strength Index) Overbought/Oversold Divergence", "MACD (Moving Average Convergence Divergence) Crossovers", "Volume Analysis & VWAP (Volume Weighted Average Price)"] },
      { num: "Module 5", title: "Risk Management & Trading Psychology", duration: "5 Hours • 4 Labs", topics: ["Position Sizing & The 1% Risk Rule per Trade", "Risk-to-Reward Ratio (1:2, 1:3) & Expected Mathematical Value", "Managing Emotions: Fear, Greed, FOMO & Revenge Trading", "Maintaining a Professional Trading Journal & Metrics"] },
      { num: "Module 6", title: "Derivatives (F&O Basics) & Live Trading Strategy Capstone", duration: "4 Hours • 3 Labs", topics: ["Introduction to Futures & Options Contracts", "Call (CE) vs Put (PE) Options Basics & Moneyness (ITM/ATM/OTM)", "Building a Rule-Based Swing Trading System", "Live Chart Multi-Timeframe Strategy Execution Capstone"] }
    ],
    capstone: "Comprehensive Multi-Timeframe Swing Trading Strategy: Complete rule-based trading plan with entry criteria, risk-reward ratios, stop-loss calculations, and 30-trade historical backtesting log.",
    skills: ["Candlestick Analysis", "Price Action", "Risk Management", "RSI / MACD", "Moving Averages", "TradingView", "Chart Patterns", "Trading Journal"]
  },

  psychology: {
    title: "Psychology & Human Behavior",
    category: "Behavioral Sciences",
    badge: '<i class="fa-solid fa-head-side-virus"></i> Psychology',
    duration: "6 Weeks • 30 Hours",
    level: "Beginner to Behavioral Analyst",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Understand cognitive science, human decision-making biases, behavioral conditioning, emotional intelligence (EQ), interpersonal communication, and organizational workplace psychology.",
    lessons: [
      { num: "Module 1", title: "Foundations of Psychology & Cognitive Architecture", duration: "5 Hours • 3 Labs", topics: ["Major Psychological Perspectives: Cognitive, Behavioral, Humanistic", "Brain Structure, Neurotransmitters (Dopamine, Serotonin) & Behavior", "Sensation, Perception & How the Brain Filters Reality", "The Subconscious Mind & Habit Loops"] },
      { num: "Module 2", title: "Memory, Learning & Behavioral Conditioning", duration: "5 Hours • 4 Labs", topics: ["Classical Conditioning (Pavlov) vs Operant Conditioning (Skinner)", "Reinforcement Schedules & Breaking Bad Habits", "Short-Term vs Long-Term Memory Storage & Retrieval", "Techniques for Accelerated Learning & Cognitive Retention"] },
      { num: "Module 3", title: "Cognitive Biases & Behavioral Economics", duration: "5 Hours • 4 Labs", topics: ["Heuristics: System 1 (Fast) vs System 2 (Slow) Thinking", "Confirmation Bias, Anchoring & Loss Aversion Effects", "Social Proof, Conformity Experiments (Asch, Milgram)", "Nudge Theory & How Choice Architecture Shapes Decisions"] },
      { num: "Module 4", title: "Emotional Intelligence (EQ) & Social Dynamics", duration: "5 Hours • 3 Labs", topics: ["Components of EQ: Self-Awareness, Self-Regulation, Empathy", "Recognizing Micro-Expressions & Body Language Cues", "Conflict Resolution, Active Listening & Assertive Communication", "Managing Stress, Burnout & Psychological Resilience"] },
      { num: "Module 5", title: "Personality Theories & Psychological Profiling", duration: "5 Hours • 4 Labs", topics: ["The Big Five Personality Traits (OCEAN Model)", "MBTI & Personality Assessments in Professional Settings", "Motivation Theories: Maslow's Hierarchy & Herzberg's Dual-Factor", "Locus of Control & Growth vs Fixed Mindset"] },
      { num: "Module 6", title: "Organizational Psychology & Workplace Culture Capstone", duration: "5 Hours • 3 Labs", topics: ["Team Dynamics, Groupthink & Psychological Safety", "Leadership Styles & Influencing Group Behaviors", "Mental Health First Aid in Academic & Corporate Environments", "Comprehensive Workplace Well-Being & Culture Blueprint Capstone"] }
    ],
    capstone: "Organizational Psychological Safety & Behavioral Intervention Blueprint: Diagnostic framework to evaluate workplace stress, eliminate cognitive biases in hiring, and boost team collaboration.",
    skills: ["Cognitive Biases", "Emotional Intelligence", "Behavioral Economics", "Personality Profiling", "Active Listening", "Habit Formation", "Conflict Resolution"]
  },

  iot: {
    title: "IOT (Internet of Things) & Smart Systems",
    category: "Hardware & IoT",
    badge: '<i class="fa-solid fa-microchip"></i> IoT Systems',
    duration: "8 Weeks • 40 Hours",
    level: "Beginner to IoT Architect",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Build intelligent connected hardware solutions. Interconnect ESP32, Arduino, sensors, and cloud communication protocols (MQTT, HTTP, WebSockets) with real-time remote dashboards.",
    lessons: [
      { num: "Module 1", title: "IoT Architecture & Microcontroller Hardware", duration: "6 Hours • 4 Labs", topics: ["IoT Layers: Perception, Network, Middleware & Application", "ESP32 / ESP8266 Pinout, GPIOs, ADC/DAC & Arduino IDE Setup", "Digital vs Analog Signals, Voltage Regulators & Power Constraints", "Programming Microcontrollers with C++ / MicroPython"] },
      { num: "Module 2", title: "Sensor Interfacing & Data Acquisition", duration: "7 Hours • 5 Labs", topics: ["Interfacing Environmental Sensors: DHT11/DHT22, BMP280", "Motion & Distance Sensors: Ultrasonic (HC-SR04), PIR Sensors", "Gas & Light Sensors: MQ-2, LDR Photocell Sensor Circuits", "Data Filtering, Noise Reduction & Calibration Techniques"] },
      { num: "Module 3", title: "Actuators, Relays & Output Control", duration: "6 Hours • 4 Labs", topics: ["Controlling Relays for High-Voltage AC Appliance Switching", "Servo Motors (SG90) & Stepper Motor Angle Control", "OLED (I2C) & LCD Displays for Local Status Reporting", "PWM (Pulse Width Modulation) for LED Dimming & Motor Speed"] },
      { num: "Module 4", title: "Wireless Communication & Network Protocols", duration: "7 Hours • 5 Labs", topics: ["Wi-Fi Modes: Station (STA) vs Access Point (AP)", "HTTP REST Client: Sending GET & POST Payloads", "MQTT Protocol Architecture: Broker, Topics, Publisher & Subscriber", "Bluetooth Low Energy (BLE) Beacon & Smartphone Interfacing"] },
      { num: "Module 5", title: "Cloud IoT Platforms & Live Telemetry Dashboards", duration: "7 Hours • 5 Labs", topics: ["Connecting Devices to Cloud Brokers (HiveMQ, Adafruit IO, ThingSpeak)", "AWS IoT Core Setup, Certificates & MQTT Device Shadows", "Real-Time Telemetry Streaming & Time-Series Data Logging", "Building Interactive Web & Mobile Dashboards with Blynk & WebSockets"] },
      { num: "Module 6", title: "Edge Computing & Smart Home Automation Capstone", duration: "7 Hours • 5 Labs", topics: ["Edge AI: Running Micro-Inference Models on Microcontrollers", "OTA (Over-The-Air) Firmware Updates & Security Hardening", "Low-Power Deep Sleep Modes & Battery Optimization", "Complete Smart Home Automation & Energy Monitoring Hub Capstone"] }
    ],
    capstone: "Cloud-Connected Smart Home Automation & Environmental Monitoring System: Real-time sensor telemetry over MQTT to cloud dashboards with remote relay control and alert notifications.",
    skills: ["ESP32", "Arduino C++", "MQTT Protocol", "Sensor Interfacing", "AWS IoT Core", "Blynk", "HTTP/REST", "I2C/SPI"]
  },

  embedded: {
    title: "Embedded Systems & Firmware Engineering",
    category: "Hardware & Firmware",
    badge: '<i class="fa-solid fa-microchip"></i> Embedded C',
    duration: "10 Weeks • 48 Hours",
    level: "Intermediate to Embedded Specialist",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master low-level Embedded C programming, ARM Cortex-M architecture, register-level peripheral manipulation, hardware interrupts, serial protocols (UART, SPI, I2C), and FreeRTOS task scheduling.",
    lessons: [
      { num: "Module 1", title: "Embedded C Programming & Bitwise Operations", duration: "8 Hours • 5 Labs", topics: ["Data Types, Fixed-Width Ints (stdint.h) & Memory Alignment", "Bitwise Operators: Bit Masking, Setting, Clearing & Toggling Bits", "Pointers, Pointer Arithmetic, Function Pointers & Callbacks", "Volatile Keyword, Const Pointers & Memory Mapped I/O"] },
      { num: "Module 2", title: "ARM Cortex-M Architecture & Toolchains", duration: "8 Hours • 5 Labs", topics: ["ARM Cortex-M Core Registers, Pipeline & Thumb-2 Instruction Set", "Memory Map, Flash vs SRAM, Stack Pointer (MSP/PSP)", "Startup Code, Vector Table, Reset Sequence & Linker Scripts", "Setting up GCC Toolchain, Keil uVision & OpenOCD Debugging"] },
      { num: "Module 3", title: "GPIOs, Timers & Hardware Interrupts (NVIC)", duration: "8 Hours • 5 Labs", topics: ["Register-Level GPIO Configuration: Mode, Speed, Pull-Up/Down", "Nested Vectored Interrupt Controller (NVIC) & Priority Levels", "Hardware Timers: Prescalers, Auto-Reload, Delays & Counter Modes", "Generating PWM Signals for Motor & LED Brightness Control"] },
      { num: "Module 4", title: "Serial Communication Protocols (UART, SPI, I2C)", duration: "8 Hours • 5 Labs", topics: ["UART Communication: Baud Rate Generator, Parity & Ring Buffers", "SPI Protocol: Master/Slave, Clock Polarity/Phase (CPOL/CPHA)", "I2C Protocol: Start/Stop Conditions, ACK/NACK, 7-bit Addressing", "DMA (Direct Memory Access) for High-Speed Zero-CPU Transfers"] },
      { num: "Module 5", title: "Real-Time Operating Systems (FreeRTOS)", duration: "8 Hours • 5 Labs", topics: ["RTOS vs Bare-Metal: Task Creation, States & Priorities", "FreeRTOS Task Scheduling: Preemptive vs Cooperative", "Inter-Task Communication: Queues & Stream Buffers", "Synchronization: Binary Semaphores, Counting Semaphores & Mutexes"] },
      { num: "Module 6", title: "Industrial Telemetry & Motor Controller Capstone", duration: "8 Hours • 5 Labs", topics: ["Low-Power Modes (Sleep, Stop, Standby) & Watchdog Timers (WDT)", "Debugging with SWD (Serial Wire Debug) & Logic Analyzers", "Writing Clean Hardware Abstraction Layers (HAL)", "Complete Industrial Motor Controller & Telemetry Engine Capstone"] }
    ],
    capstone: "FreeRTOS Industrial Motor Controller & Telemetry Gateway: Dual-task embedded firmware running on ARM Cortex-M with DMA-based sensor reading, PID speed control, and UART telemetry.",
    skills: ["Embedded C", "ARM Cortex-M", "FreeRTOS", "UART / SPI / I2C", "DMA", "Timers & PWM", "Keil / STM32", "Interrupts"]
  },

  ev: {
    title: "Hybrid and Electric Vehicles (EV Engineering)",
    category: "Automotive & CleanTech",
    badge: '<i class="fa-solid fa-car-battery"></i> EV Engineering',
    duration: "10 Weeks • 48 Hours",
    level: "Beginner to Automotive EV Engineer",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master EV powertrain engineering, battery cell chemistries (LFP/NMC), Battery Management Systems (BMS), motor drives (BLDC/PMSM), Field-Oriented Control (FOC), regenerative braking, and MATLAB powertrain simulations.",
    lessons: [
      { num: "Module 1", title: "EV Architecture & Powertrain Fundamentals", duration: "8 Hours • 4 Labs", topics: ["EV Classification: BEV, HEV, PHEV & FCEV Architectures", "Tractive Effort Calculations: Rolling Resistance, Aerodynamics, Gradient", "Motor Torque-Speed Characteristics & Transmission Sizing", "Well-to-Wheel Efficiency & Clean Mobility Standards"] },
      { num: "Module 2", title: "Battery Chemistries & Pack Sizing", duration: "8 Hours • 5 Labs", topics: ["Lithium-Ion Chemistries: LFP (LiFePO4) vs NMC vs LTO", "Cell Voltage Curves, C-Rate, Specific Energy & Cycle Life", "Equivalent Circuit Modeling (Thevenin Model) of Li-Ion Cells", "Sizing a 72V / 400V Battery Pack: Series vs Parallel Configurations"] },
      { num: "Module 3", title: "Battery Management Systems (BMS) Design", duration: "8 Hours • 5 Labs", topics: ["BMS Architecture: Master-Slave Topologies & High-Voltage Isolation", "Cell Voltage, Temperature & Pack Current Monitoring (AFE)", "Passive vs Active Cell Balancing Algorithms", "Overvoltage, Undervoltage, Short Circuit & Thermal Safety Protections"] },
      { num: "Module 4", title: "State of Charge (SoC) & State of Health (SoH)", duration: "8 Hours • 5 Labs", topics: ["Coulomb Counting Method & Current Sensor Drift Correction", "Open Circuit Voltage (OCV) vs SoC Lookup Relationships", "Extended Kalman Filter (EKF) for Real-Time SoC Estimation", "Battery Degradation Mechanisms & SoH Capacity Fade Modeling"] },
      { num: "Module 5", title: "Electric Motors, Inverters & Field-Oriented Control", duration: "8 Hours • 5 Labs", topics: ["BLDC vs Permanent Magnet Synchronous Motors (PMSM)", "3-Phase Voltage Source Inverters (VSI) & Space Vector PWM (SVPWM)", "Field-Oriented Control (FOC): Clarke & Park Mathematical Transforms", "Regenerative Braking Energy Recovery Dynamics"] },
      { num: "Module 6", title: "CAN Bus Protocols & MATLAB Powertrain Simulation Capstone", duration: "8 Hours • 5 Labs", topics: ["Automotive CAN Bus Protocol & BMS Telemetry Messages", "Battery Thermal Management Systems (BTMS): Liquid vs Air Cooling", "Simulink Complete Drive Cycle Modeling (WLTP, FTP75)", "Complete 72V EV Powertrain & BMS Control Algorithm Capstone"] }
    ],
    capstone: "MATLAB/Simulink 72V Electric Vehicle Powertrain & BMS Simulation: Complete model featuring PMSM motor drive, FOC control, EKF SoC estimation, and WLTP drive-cycle energy analysis.",
    skills: ["MATLAB / Simulink", "BMS Architecture", "Lithium-Ion Chemistries", "FOC Control", "CAN Bus", "SoC Estimation", "Motor Sizing", "Thermal Management"]
  },

  vlsi: {
    title: "VLSI & Chip Design",
    category: "Semiconductors & Hardware",
    badge: '<i class="fa-solid fa-microchip"></i> VLSI Design',
    duration: "10 Weeks • 48 Hours",
    level: "Intermediate to ASIC/FPGA Engineer",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master digital VLSI design, CMOS physics, Verilog HDL synthesis, combinational/sequential logic design, static timing analysis (STA), and FPGA hardware implementation.",
    lessons: [
      { num: "Module 1", title: "MOSFET Physics & CMOS Inverter Theory", duration: "8 Hours • 4 Labs", topics: ["Semiconductor Physics: NMOS & PMOS Operating Regions", "CMOS Inverter: VTC Curves, Noise Margins & Propagation Delay", "Dynamic, Short-Circuit & Static Leakage Power Dissipation", "Pass Transistor Logic & Transmission Gates"] },
      { num: "Module 2", title: "Verilog HDL Syntax & Structural Modeling", duration: "8 Hours • 5 Labs", topics: ["Verilog Syntax, Modules, Ports, Data Types (wire, reg)", "Gate-Level Structural Modeling of Adders & Multiplexers", "Dataflow Modeling using continuous assign statements", "Writing Comprehensive Testbenches & Test Vectors in ModelSim"] },
      { num: "Module 3", title: "Behavioral Verilog & Sequential Circuits", duration: "8 Hours • 5 Labs", topics: ["always Blocks, Sensitivity Lists & Blocking (=) vs Non-blocking (<=)", "Design of D-Flip Flops, Registers, Counters & Shift Registers", "Finite State Machines (FSM): Mealy vs Moore Architectures", "Clock Domain Crossing (CDC) & Glitch Elimination"] },
      { num: "Module 4", title: "Digital Arithmetic & Datapath Architectures", duration: "8 Hours • 5 Labs", topics: ["High-Speed Adders: Ripple Carry, Carry Lookahead (CLA)", "Multipliers: Array Multiplier, Wallace Tree & Booth's Algorithm", "ALU (Arithmetic Logic Unit) Design with Flag Generation", "Register Files & Memory Array (SRAM) Organization"] },
      { num: "Module 5", title: "Static Timing Analysis (STA) & ASIC Flow", duration: "8 Hours • 5 Labs", topics: ["ASIC Design Flow: RTL to GDSII Overview", "Setup Time, Hold Time, Clock Jitter & Clock Skew Analysis", "Timing Violations & Path Slack Calculation", "Synthesis, Technology Mapping & Standard Cell Libraries"] },
      { num: "Module 6", title: "FPGA Architecture & RISC Processor Core Capstone", duration: "8 Hours • 5 Labs", topics: ["FPGA Architecture: LUTs, CLBs, BRAM, DSP Slices & IOBs", "FPGA Implementation Flow: Synthesis, Place & Route, Bitstream", "Xilinx Vivado Toolchain Workflow & Hardware Debugging", "Complete 8-Bit RISC Microprocessor Core in Verilog Capstone"] }
    ],
    capstone: "Pipelined 8-Bit RISC Microprocessor Core in Verilog HDL: Features ALU, instruction decoder, register file, program counter, and full ModelSim verification testbench.",
    skills: ["Verilog HDL", "ModelSim", "Xilinx Vivado", "CMOS Logic", "Static Timing Analysis", "FSM Design", "FPGA Flow", "RTL Synthesis"]
  },

  nanotech: {
    title: "Nano Technology & Materials",
    category: "Materials Science & Nanotech",
    badge: '<i class="fa-solid fa-atom"></i> Nanotechnology',
    duration: "6 Weeks • 30 Hours",
    level: "Beginner to Nanomaterials Specialist",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Explore nanoscale physics, nanomaterial synthesis (carbon nanotubes, graphene, quantum dots), characterization techniques (SEM, TEM, XRD), and modern nano-electronic applications.",
    lessons: [
      { num: "Module 1", title: "Foundations of Nanoscience & Quantum Scale", duration: "5 Hours • 3 Labs", topics: ["Scale of Nanotechnology (1-100 nm) & Surface-to-Volume Ratio", "Quantum Confinement Effects & Density of States", "Classification of Nanomaterials: 0D, 1D, 2D, 3D Nanostructures", "Mechanical, Optical & Electronic Properties at Nanoscale"] },
      { num: "Module 2", title: "Synthesis of Nanomaterials (Top-Down & Bottom-Up)", duration: "5 Hours • 4 Labs", topics: ["Top-Down Methods: Ball Milling, Photolithography, Laser Ablation", "Bottom-Up Methods: Sol-Gel, Chemical Vapor Deposition (CVD)", "Hydrothermal & Solvothermal Nanoparticle Synthesis", "Green Synthesis of Metal Nanoparticles (Silver/Gold)"] },
      { num: "Module 3", title: "Carbon-Based Nanomaterials: Graphene & CNTs", duration: "5 Hours • 4 Labs", topics: ["Graphene: Dirac Cones, Ultra-High Electron Mobility & Strength", "Carbon Nanotubes (CNTs): Single-Walled (SWCNT) vs Multi-Walled", "Synthesis of Graphene: Chemical Exfoliation vs CVD Growth", "Applications in Supercapacitors, Flexible Displays & Composites"] },
      { num: "Module 4", title: "Nanomaterial Characterization Techniques", duration: "5 Hours • 4 Labs", topics: ["Scanning Electron Microscopy (SEM) & Energy Dispersive X-Ray (EDX)", "Transmission Electron Microscopy (TEM) & High-Resolution Imaging", "X-Ray Diffraction (XRD) & Crystallite Size by Scherrer Equation", "Atomic Force Microscopy (AFM) Surface Topography"] },
      { num: "Module 5", title: "Nanomedicine & Environmental Applications", duration: "5 Hours • 3 Labs", topics: ["Targeted Drug Delivery Systems using Liposomes & Nanocarriers", "Magnetic Nanoparticles for MRI Contrast & Hyperthermia", "Nanomaterials for Water Purification & Photocatalysis (TiO2)", "Nanotoxicology & Environmental Safety Regulations"] },
      { num: "Module 6", title: "Nano-Electronics & Next-Gen Devices Capstone", duration: "5 Hours • 3 Labs", topics: ["Quantum Dots in Next-Gen QLED Displays & Solar Cells", "Memristors & Neuromorphic Computing Hardware", "Carbon Nanotube Field-Effect Transistors (CNT-FETs)", "High-Efficiency Nanomaterial Energy Harvesting Device Capstone"] }
    ],
    capstone: "Graphene-Enhanced Supercapacitor & Energy Storage Blueprint: Synthesis design, surface area optimization, characterization methodology, and energy density calculations.",
    skills: ["Nanomaterials", "Graphene / CNTs", "SEM / TEM", "XRD Analysis", "Quantum Dots", "Synthesis Techniques", "Nano-Electronics"]
  },

  autocad: {
    title: "AutoCAD (2D Drafting & 3D Modeling)",
    category: "Design & CAD Engineering",
    badge: '<i class="fa-solid fa-compass-drafting"></i> AutoCAD 2D/3D',
    duration: "8 Weeks • 40 Hours",
    level: "Beginner to CAD Drafter",
    language: "English",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "Master precision 2D drafting, geometric constraints, layers, dimensioning standards, dynamic blocks, isometric projections, 3D solid modeling, and architectural/mechanical construction drawings.",
    lessons: [
      { num: "Module 1", title: "AutoCAD Interface & Coordinate Systems", duration: "6 Hours • 4 Labs", topics: ["User Interface: Ribbon, Command Line, UCS & Drafting Settings", "Coordinate Systems: Absolute, Relative Rectangular, Relative Polar", "Object Snaps (Osnap), Ortho Mode & Polar Tracking Precision", "Basic Draw Commands: Line, Polyline, Circle, Arc, Rectangle"] },
      { num: "Module 2", title: "Precision Editing & Modifying Tools", duration: "7 Hours • 5 Labs", topics: ["Modify Commands: Move, Copy, Rotate, Scale, Stretch, Trim, Extend", "Fillet, Chamfer, Offset & Array (Rectangular, Polar, Path)", "Grips Editing, Object Selection Methods (Window vs Crossing)", "Creating & Managing Layers, Lineweights, Colors & Linetypes"] },
      { num: "Module 3", title: "Dimensions, Tolerances & Annotation Standards", duration: "7 Hours • 5 Labs", topics: ["Linear, Aligned, Angular, Radial & Arc Length Dimensions", "Configuring Dimension Styles (DimStyle) & Fit Options", "Geometric Dimensioning & Tolerancing (GD&T) Basics", "Multi-Line Text (MText), Leaders & Tables with Data Links"] },
      { num: "Module 4", title: "Blocks, Attributes & External References (XRefs)", duration: "6 Hours • 4 Labs", topics: ["Creating Reusable Blocks & Block Insertion Base Points", "Dynamic Blocks: Parameters, Actions (Stretch, Visibility, Flip)", "Block Attributes for Title Blocks & Automated Bill of Materials (BOM)", "External References (XRefs) Management in Collaborative Teams"] },
      { num: "Module 5", title: "Isometric Drawings & Orthographic Projections", duration: "7 Hours • 5 Labs", topics: ["Setting up Isometric Snap & Isocircles for 2.5D Views", "First Angle vs Third Angle Orthographic Projection Standards", "Section Views: Full Section, Half Section, Offset Section & Hatching", "Paper Space Layouts, Viewports, Title Block Templates & PDF Plotting"] },
      { num: "Module 6", title: "3D Solid Modeling & Construction Blueprint Capstone", duration: "7 Hours • 5 Labs", topics: ["3D Modeling Workspace: Extrude, Revolve, Sweep & Loft Commands", "Boolean Operations: Union, Subtract, Intersect Solid Bodies", "Applying Visual Styles, Materials, Lights & 3D Renderings", "Complete 2BHK Architectural Floor Plan & Mechanical Assembly Capstone"] }
    ],
    capstone: "Complete 2BHK Architectural Residential Floor Plan & Elevation Blueprint: Full working drawings with dimensions, furniture layout, door/window schedules, structural cross-sections, and title block plotting.",
    skills: ["AutoCAD 2D", "3D Solid Modeling", "Layers & XRefs", "Dynamic Blocks", "GD&T Standards", "Plotting / Layouts", "Floor Plans", "Isometric Views"]
  },

  python_telugu: {
    title: "Python Programming (Telugu)",
    category: "Regional Track • Telugu",
    badge: '<i class="fa-solid fa-language"></i> తెలుగు ట్రైనింగ్',
    duration: "8 Weeks • 40+ Hours",
    level: "Beginner to Placement Ready",
    language: "Telugu (తెలుగు) + English Terminology",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "పైథాన్ ప్రోగ్రామింగ్ భాషను మొదటినుంచి పరిశ్రమ స్థాయి ప్రాజెక్ట్‌ల వరకు సులభమైన తెలుగులో నేర్చుకోండి. బేసిక్స్, OOPs, డేటా స్ట్రక్చర్స్, ఫైల్ హ్యాండ్లింగ్ మరియు ఇంటర్వ్యూ కోడింగ్ ప్రశ్నలతో కూడిన పూర్తి శిక్షణ.",
    lessons: [
      { num: "Module 1", title: "పైథాన్ పరిచయం & వేరియబుల్స్ (Python Basics in Telugu)", duration: "6 Hours • 4 Labs", topics: ["పైథాన్ ఇన్‌స్టాలేషన్ & VS Code సెటప్ (తెలుగులో విశ్లేషణ)", "Data Types: Numbers, Strings, Booleans & Type Casting", "Variables, Dynamic Typing & Memory Allocation", "Input/Output ఫంక్షన్లు & Print Formatting (F-Strings)"] },
      { num: "Module 2", title: "కంట్రోల్ స్టేట్‌మెంట్స్ & లూప్స్ (Control Flow & Loops)", duration: "7 Hours • 5 Labs", topics: ["If-Else, Elif కండిషనల్ స్టేట్‌మెంట్స్", "For Loop & While Loop ప్రాక్టీస్ & Break, Continue, Pass", "Range ఫంక్షన్ & Nested Loops తో పాటర్న్ ప్రోగ్రామింగ్", "లాజికల్ బిల్డింగ్ ప్రాబ్లమ్స్ & ఇంటర్వ్యూ క్వశ్చన్స్"] },
      { num: "Module 3", title: "డేటా స్ట్రక్చర్స్ (Lists, Tuples, Sets, Dictionaries)", duration: "8 Hours • 6 Labs", topics: ["Lists: Indexing, Slicing, Built-in Methods & Operations", "Tuples: Immutability & Packing/Unpacking", "Dictionaries: Key-Value Pairs, Nested Dictionaries & Methods", "Sets: Unique Elements, Union, Intersection & Comprehensions"] },
      { num: "Module 4", title: "ఫంక్షన్స్ & మాడ్యూల్స్ (Functions & Modules)", duration: "7 Hours • 4 Labs", topics: ["Function డెఫినిషన్, Parameters (*args, **kwargs) & Return Values", "Lambda Functions, Map, Filter & Reduce Functions", "Python Built-in Modules (math, random, datetime, os)", "కస్టమ్ మాడ్యూల్స్ క్రియేట్ చేయడం & Import చేయడం"] },
      { num: "Module 5", title: "ఆబ్జెక్ట్ ఓరియెంటెడ్ ప్రోగ్రామింగ్ (OOPs in Telugu)", duration: "8 Hours • 6 Labs", topics: ["Classes & Objects కాన్సెప్ట్, __init__ Constructor", "Encapsulation, Public & Private Variables", "Inheritance (Single, Multiple, Multilevel) & Super()", "Polymorphism, Method Overriding & Abstract Classes"] },
      { num: "Module 6", title: "ఫైల్ హ్యాండ్లింగ్, ఎక్సెప్షన్స్ & లైవ్ ప్రాజెక్ట్ (Capstone)", duration: "8 Hours • 5 Labs", topics: ["Try-Except-Finally ఎర్రర్ హ్యాండ్లింగ్ & Custom Exceptions", "Text & CSV ఫైల్స్ రీడ్/రైట్ చేయడం", "JSON డేటా ప్రాసెసింగ్ & API కనెక్టివిటీ", "స్టూడెంట్ మేనేజ్‌మెంట్ & అటెండెన్స్ ఆటోమేషన్ లైవ్ ప్రాజెక్ట్"] }
    ],
    capstone: "ఆటోమేటెడ్ స్టూడెంట్ రికార్డ్స్ & గ్రేడింగ్ సిస్టమ్ (Live Project): ఫైల్ స్టోరేజ్, కస్టమ్ ఎక్సెప్షన్ హ్యాండ్లింగ్, OOP స్ట్రక్చర్ మరియు రిపోర్ట్ జనరేషన్ ఫీచర్లు గల లైవ్ ప్రాజెక్ట్.",
    skills: ["Python 3", "OOPs in Telugu", "Data Structures", "File Handling", "Exception Handling", "VS Code", "Problem Solving", "Interview Prep"]
  },

  java_telugu: {
    title: "Java Programming (Telugu)",
    category: "Regional Track • Telugu",
    badge: '<i class="fa-solid fa-language"></i> తెలుగు ట్రైనింగ్',
    duration: "10 Weeks • 50+ Hours",
    level: "Beginner to Enterprise Ready",
    language: "Telugu (తెలుగు) + English Terminology",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "జావా ప్రోగ్రామింగ్ బేసిక్స్ నుంచి అడ్వాన్స్‌డ్ OOPs కాన్సెప్ట్స్, కలెక్షన్స్ ఫ్రేమ్‌వర్క్, మల్టీ-థ్రెడింగ్ మరియు ఇంటర్వ్యూ కోడింగ్ సమస్యలను సంపూర్ణ తెలుగులో నేర్చుకోండి.",
    lessons: [
      { num: "Module 1", title: "జావా పరిచయం & JVM ఆర్కిటెక్చర్ (Java Basics)", duration: "7 Hours • 4 Labs", topics: ["JDK, JRE & JVM వర్కింగ్ ప్రిన్సిపుల్స్ (తెలుగులో విశ్లేషణ)", "Primitive Data Types, Variables & Type Casting", "Operators & Control Flow (If-Else, Switch-Case)", "While, For & Do-While Loops ప్రాక్టీస్"] },
      { num: "Module 2", title: "ఆబ్జెక్ట్ ఓరియెంటెడ్ ప్రిన్సిపుల్స్ (OOPs in Java)", duration: "9 Hours • 6 Labs", topics: ["Classes, Objects, Constructors & this కీవర్డ్", "Encapsulation & Access Modifiers (public, private, protected)", "Inheritance & super కీవర్డ్ ఉపయోగాలు", "Polymorphism (Method Overloading vs Method Overriding)", "Abstract Classes & Interfaces తేడాలు"] },
      { num: "Module 3", title: "అరేస్ & స్ట్రింగ్ హ్యాండ్లింగ్ (Arrays & Strings)", duration: "7 Hours • 5 Labs", topics: ["1D & 2D Arrays డిక్లరేషన్, ఇటరేషన్ & మెమరీ", "String Immutability & String Constant Pool (SCP)", "StringBuilder vs StringBuffer పెర్ఫార్మెన్స్", "కామన్ ఇంటర్వ్యూ స్ట్రింగ్ సమస్యలు (Anagram, Palindrome, Reverse)"] },
      { num: "Module 4", title: "ఎక్సెప్షన్ హ్యాండ్లింగ్ & ప్యాకేజీలు (Exception Handling)", duration: "8 Hours • 5 Labs", topics: ["Checked vs Unchecked Exceptions", "try-catch-finally బ్లాక్స్ & throw, throws కీవర్డ్స్", "కస్టమ్ యూజర్ డిఫైన్డ్ ఎక్సెప్షన్స్ క్రియేషన్", "Java Packages & Modular Code Organization"] },
      { num: "Module 5", title: "కలెక్షన్స్ ఫ్రేమ్‌వర్క్ (Collections Framework)", duration: "10 Hours • 6 Labs", topics: ["List Interface: ArrayList vs LinkedList", "Set Interface: HashSet & TreeSet కాన్సెప్ట్స్", "Map Interface: HashMap వర్కింగ్ & TreeMap", "Generics, Iterator & Collections Utility Class"] },
      { num: "Module 6", title: "మల్టీ-థ్రెడింగ్, JDBC & బ్యాంకింగ్ ప్రాజెక్ట్ (Capstone)", duration: "9 Hours • 5 Labs", topics: ["Thread Creation (Thread Class vs Runnable Interface)", "Synchronization & Deadlock నివారణ", "JDBC డేటాబేస్ కనెక్టివిటీ బేసిక్స్", "రియల్-టైమ్ బ్యాంక్ అకౌంట్ మేనేజ్‌మెంట్ సిస్టమ్ లైవ్ ప్రాజెక్ట్"] }
    ],
    capstone: "ఆన్‌లైన్ బ్యాంకింగ్ మేనేజ్‌మెంట్ సిస్టమ్ (Live Project): ఖాతాదారుల డేటా, డిపాజిట్/విత్‌డ్రా ట్రాన్సాక్షన్స్, ఎక్సెప్షన్ హ్యాండ్లింగ్ మరియు JDBC సపోర్ట్ గల పూర్తి ఎంటర్‌ప్రైజ్ ప్రాజెక్ట్.",
    skills: ["Java 21", "OOPs in Telugu", "Collections Framework", "Multithreading", "JDBC", "Exception Handling", "Eclipse/IntelliJ", "DSA Prep"]
  },

  html_css_telugu: {
    title: "HTML & CSS (Telugu)",
    category: "Regional Track • Telugu",
    badge: '<i class="fa-solid fa-language"></i> తెలుగు ట్రైనింగ్',
    duration: "6 Weeks • 30 Hours",
    level: "Beginner to Web Designer",
    language: "Telugu (తెలుగు) + English Terminology",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "వెబ్‌సైట్ డిజైనింగ్ & డెవలప్‌మెంట్‌ను తెలుగులో సులభంగా నేర్చుకోండి. HTML5 సిమ్యాంటిక్ ట్యాగ్‌లు, CSS3 కలర్స్, బాక్స్ మోడల్, Flexbox, Grid మరియు రెస్పాన్సివ్ లేఅవుట్స్ ప్రాక్టీస్.",
    lessons: [
      { num: "Module 1", title: "HTML5 పరిచయం & వెబ్ పేజీ నిర్మాణం (HTML5 Basics)", duration: "5 Hours • 4 Labs", topics: ["వెబ్ ఎలా పనిచేస్తుంది? క్లయింట్-సర్వర్ ఆర్కిటెక్చర్", "HTML5 డాక్యుమెంట్ స్ట్రక్చర్ & హెడ్డింగ్స్, పారాగ్రాఫ్స్", "టెక్స్ట్ ఫార్మాటింగ్, లింక్స్ (Anchor Tags) & ఇమేజెస్", "Semantic Tags (<header>, <nav>, <main>, <footer>)"] },
      { num: "Module 2", title: "HTML5 ఫారమ్స్ & టేబుల్స్ (Forms & Tables)", duration: "5 Hours • 4 Labs", topics: ["HTML Tables, Rows, Cols & Styling Attributes", "HTML5 Forms, Input Types (text, email, password, date)", "Dropdowns (<select>), Checkboxes, Radio Buttons", "Form Validations (required, pattern) & Submit Events"] },
      { num: "Module 3", title: "CSS3 బేసిక్స్ & బాక్స్ మోడల్ (CSS Styling)", duration: "5 Hours • 4 Labs", topics: ["CSS Selectors (Element, Class, ID, Pseudo-classes)", "Inline, Internal & External CSS తేడాలు", "CSS Box Model: Margin, Border, Padding, Content", "Colors (HEX, RGB, HSL), Backgrounds & Google Fonts"] },
      { num: "Module 4", title: "CSS Flexbox తో లేఅవుట్ డిజైన్ (Flexbox Mastery)", duration: "5 Hours • 4 Labs", topics: ["Flex Container & Flex Items కాన్సెప్ట్", "justify-content, align-items, flex-direction ఉపయోగాలు", "flex-grow, flex-shrink & flex-wrap ప్రాక్టీస్", "రెస్పాన్సివ్ నావిగేషన్ బార్ & కార్డ్స్ గ్రిడ్ డిజైన్"] },
      { num: "Module 5", title: "CSS Grid & 2D లేఅవుట్స్ (CSS Grid System)", duration: "5 Hours • 4 Labs", topics: ["CSS Grid పరిచయం: grid-template-columns & rows", "Fraction Units (fr), repeat(), minmax() ఫంక్షన్లు", "Grid Gap, Grid Areas & క్లిష్టమైన పేజీ లేఅవుట్స్", "Flexbox vs Grid: ఎప్పుడు ఏది వాడాలి?"] },
      { num: "Module 6", title: "రెస్పాన్సివ్ డిజైన్ & లైవ్ పోర్ట్‌ఫోలియో ప్రాజెక్ట్ (Capstone)", duration: "5 Hours • 4 Labs", topics: ["Media Queries తో మొబైల్ & టాబ్లెట్ రెస్పాన్సివ్ డిజైన్", "CSS Transitions, Transforms & బటన్ హోవర్ ఎఫెక్ట్స్", "CSS Variables & డార్క్ మోడ్ స్టైలింగ్", "పూర్తి రెస్పాన్సివ్ పర్సనల్ పోర్ట్‌ఫోలియో వెబ్‌సైట్ ప్రాజెక్ట్"] }
    ],
    capstone: "కంప్లీట్ రెస్పాన్సివ్ పర్సనల్ రెజ్యూమ్ & పోర్ట్‌ఫోలియో వెబ్‌సైట్ (Live Project): మొబైల్, ల్యాప్‌టాప్‌లలో పర్ఫెక్ట్‌గా కనిపించే ఆధునిక వెబ్‌సైట్ రూపకల్పన.",
    skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Media Queries", "Responsive Web Design", "UI Styling", "VS Code"]
  },

  javascript_telugu: {
    title: "JavaScript (Telugu)",
    category: "Regional Track • Telugu",
    badge: '<i class="fa-solid fa-language"></i> తెలుగు ట్రైనింగ్',
    duration: "8 Weeks • 40 Hours",
    level: "Beginner to Frontend Specialist",
    language: "Telugu (తెలుగు) + English Terminology",
    certification: "ISO 9001 & AICTE Recognized",
    overview: "జావాస్క్రిప్ట్ ప్రోగ్రామింగ్‌ను పూర్తిగా తెలుగులో అర్థం చేసుకోండి. ES6+ సింటాక్స్, DOM మ్యానిప్యులేషన్, ఈవెంట్ హ్యాండ్లింగ్, Asynchronous JS, Promises, Fetch API మరియు లైవ్ ప్రాజెక్ట్స్.",
    lessons: [
      { num: "Module 1", title: "జావాస్క్రిప్ట్ ఫండమెంటల్స్ (JS Basics in Telugu)", duration: "6 Hours • 4 Labs", topics: ["జావాస్క్రిప్ట్ రోల్ & బ్రౌజర్ ఇంజిన్ (V8)", "var, let, const వేరియబుల్స్ & స్కోప్ తేడాలు", "Data Types: String, Number, Boolean, Null, Undefined", "Operators & Type Coercion (== vs ===)"] },
      { num: "Module 2", title: "ఫంక్షన్స్ & ఆధునిక ES6+ ఫీచర్లు (ES6+ Features)", duration: "7 Hours • 5 Labs", topics: ["Regular Functions vs Arrow Functions (=>)", "Template Literals, Default Parameters & Rest/Spread Operators", "Destructuring Objects & Arrays", "Higher-Order Functions: map, filter, reduce, forEach"] },
      { num: "Module 3", title: "DOM మ్యానిప్యులేషన్ & ఈవెంట్స్ (DOM & Events)", duration: "7 Hours • 5 Labs", topics: ["DOM ట్రీ పరిచయం, getElementById, querySelector", "ఇన్నర్ HTML, textContent & డైనమిక్ స్టైల్ ఛేంజ్", "Event Listeners: click, keyup, submit, change", "Creating & Appending Elements dynamically"] },
      { num: "Module 4", title: "ఆబ్జెక్ట్స్, అరేస్ & లోకల్ స్టోరేజ్ (Data Storage)", duration: "6 Hours • 4 Labs", topics: ["JavaScript Objects, Methods & this కీవర్డ్", "Complex Arrays of Objects డేటా హ్యాండ్లింగ్", "JSON.stringify() & JSON.parse() ప్రాక్టీస్", "Browser LocalStorage & SessionStorage తో డేటా సేవింగ్"] },
      { num: "Module 5", title: "అసింక్రోనస్ JS & API ఇంటిగ్రేషన్ (Async/Await & APIs)", duration: "7 Hours • 5 Labs", topics: ["Synchronous vs Asynchronous ప్రోగ్రామింగ్", "Callbacks, Callback Hell & Promises కాన్సెప్ట్", "Modern async / await తో క్లీన్ కోడ్ రాయడం", "Fetch API తో లైవ్ సర్వర్ డేటా పొందడం"] },
      { num: "Module 6", title: "లైవ్ వెదర్ & టాస్క్ మేనేజర్ ప్రాజెక్ట్ (Capstone)", duration: "7 Hours • 5 Labs", topics: ["Form Validation & User Input Error Handling", "Live OpenWeatherMap API కాలింగ్ & UI అప్‌డేట్", "టాస్క్ మేనేజర్ (CRUD) అప్లికేషన్ నిర్మాణం", "డీబగ్గింగ్ టెక్నిక్స్ & ఇంటర్వ్యూ కోడింగ్ ప్రిపరేషన్"] }
    ],
    capstone: "రియల్-టైమ్ వెదర్ ఫోర్‌కాస్ట్ & ఇంటరాక్టివ్ టాస్క్ ట్రాకర్ యాప్ (Live Project): Fetch API, LocalStorage మరియు డైనమిక్ DOM తో రూపొందించబడిన పూర్తి వెబ్ అప్లికేషన్.",
    skills: ["JavaScript ES6+", "DOM Manipulation", "Async/Await", "Fetch API", "LocalStorage", "Event Handling", "JSON", "Problem Solving"]
  }
};

// --- OPEN COURSE DETAILS & LESSONS MODAL ---
function openCourseDetailsModal(courseKey) {
  // Direct match or fuzzy match
  let course = coursesDetailedSyllabus[courseKey];
  if (!course) {
    // Attempt lowercase fallback
    const cleanKey = (courseKey || '').toLowerCase().replace(/[^a-z0-9_]/g, '');
    course = coursesDetailedSyllabus[cleanKey];
  }
  if (!course) {
    // Default fallback to Python if unknown key
    course = coursesDetailedSyllabus['python'];
  }

  currentSelectedCourse = course;

  // 1. Populate Header Area (No logo box, clean text alignment)
  const headerArea = document.getElementById('courseModalHeaderArea');
  if (headerArea) {
    headerArea.innerHTML = `
      <div style="margin-bottom:1.25rem; padding-right:2.5rem;">
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.45rem; align-items:center;">
          <span class="badge badge-blue" style="font-size:0.75rem; font-weight:700;">${course.category}</span>
          <span class="badge badge-emerald" style="font-size:0.75rem; font-weight:700;"><i class="fa-solid fa-earth-americas"></i> ${course.language}</span>
        </div>
        <h2 style="font-size:1.65rem; font-weight:800; margin:0; color:var(--text-primary); line-height:1.25; letter-spacing:-0.02em;">
          ${course.title}
        </h2>
      </div>
    `;
  }

  // 2. Populate 4 Highlights
  const statsGrid = document.getElementById('courseModalStatsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = `
      <div class="course-modal-stat-pill">
        <span><i class="fa-regular fa-clock" style="color:var(--accent-blue);"></i> Duration</span>
        <strong>${course.duration}</strong>
      </div>
      <div class="course-modal-stat-pill">
        <span><i class="fa-solid fa-layer-group" style="color:var(--accent-emerald);"></i> Level</span>
        <strong>${course.level}</strong>
      </div>
      <div class="course-modal-stat-pill">
        <span><i class="fa-solid fa-language" style="color:var(--accent-pink);"></i> Track</span>
        <strong>${course.language}</strong>
      </div>
      <div class="course-modal-stat-pill">
        <span><i class="fa-solid fa-award" style="color:var(--accent-amber);"></i> Certificate</span>
        <strong>${course.certification}</strong>
      </div>
    `;
  }

  // 3. Populate Overview
  const overviewEl = document.getElementById('courseModalOverview');
  if (overviewEl) {
    overviewEl.innerText = course.overview;
  }

  // 4. Populate Lessons / Syllabus Count
  const lessonsCount = document.getElementById('courseModalModulesCount');
  if (lessonsCount) {
    const totalTopics = course.lessons.reduce((acc, l) => acc + (l.topics ? l.topics.length : 0), 0);
    lessonsCount.innerText = `${course.lessons.length} Modules • ${totalTopics} Lessons & Topics`;
  }

  // 5. Populate Lessons List
  const lessonsList = document.getElementById('courseModalLessonsList');
  if (lessonsList) {
    lessonsList.innerHTML = course.lessons.map(module => `
      <div class="course-lesson-module-card">
        <div class="course-lesson-header">
          <div class="course-lesson-title">
            <i class="fa-solid fa-folder-open" style="color:var(--accent-blue);"></i>
            <span><strong>${module.num}:</strong> ${module.title}</span>
          </div>
          <span class="course-lesson-badge"><i class="fa-regular fa-clock"></i> ${module.duration}</span>
        </div>
        <ul class="course-lesson-topics-list">
          ${module.topics.map(t => `<li><i class="fa-solid fa-circle-check"></i> <span>${t}</span></li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  // 6. Populate Capstone
  const capstoneEl = document.getElementById('courseModalCapstone');
  if (capstoneEl) {
    capstoneEl.innerText = course.capstone;
  }

  // 7. Populate Skills Pills
  const skillsPills = document.getElementById('courseModalSkillsPills');
  if (skillsPills) {
    skillsPills.innerHTML = course.skills.map(s => `
      <span style="font-size:0.75rem; font-weight:700; background:rgba(37,99,235,0.12); color:var(--accent-blue); padding:0.25rem 0.65rem; border-radius:var(--radius-full); border:1px solid rgba(37,99,235,0.2);">
        ${s}
      </span>
    `).join('');
  }

  // Open modal smoothly
  openModal('courseDetailsModal');
}

// --- ENROLL BUTTON INSIDE COURSE MODAL ---
function enrollCurrentModalCourse() {
  if (currentSelectedCourse) {
    enrollViaWhatsApp(currentSelectedCourse.title);
  } else {
    enrollViaWhatsApp('InfySkill Training Course');
  }
}

// --- GLOBAL STARTUP INITIALIZATIONS ---
document.addEventListener('DOMContentLoaded', () => {
  initCampusFilmstrip();
  initFullGallery();
  initImageDeploymentResilience();
});

// Fallback direct execution
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initCampusFilmstrip();
  initFullGallery();
  initImageDeploymentResilience();
}

// --- UNIVERSAL IMAGE DEPLOYMENT RESILIENCE CONTROLLER ---
// Automatically handles root vs images/ path resolution and offline fallback
function initImageDeploymentResilience() {
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el && el.tagName === 'IMG') {
      const src = el.getAttribute('src') || '';
      const step = parseInt(el.dataset.fallbackStep || '0', 10);
      
      // Step 1: If in root, try images/
      if (step === 0 && !src.startsWith('images/') && !src.startsWith('http')) {
        el.dataset.fallbackStep = '1';
        el.src = 'images/' + src.split('/').pop();
        return;
      }
      
      // Step 2: If in images/, try root
      if (step === 0 && src.startsWith('images/')) {
        el.dataset.fallbackStep = '1';
        el.src = src.replace(/^images\//, '');
        return;
      }

      // Step 3: For external or failed images, provide clean SVG fallback
      if (step < 2) {
        el.dataset.fallbackStep = '2';
        const alt = el.getAttribute('alt') || 'InfySkill Tech Education';
        el.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%231e3a8a"/><stop offset="100%" stop-color="%23312e81"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><circle cx="300" cy="140" r="45" fill="%232563eb" opacity="0.4"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="28" font-weight="bold">InfySkill EduTech</text><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" fill="%2393c5fd" font-family="sans-serif" font-size="14">${encodeURIComponent(alt)}</text></svg>`;
      }
    }
  }, true);
}





