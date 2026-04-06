// TypeScript interfaces
interface Job {
  id: number;
  title: string;
  company: string;
  salary: string;
  location: string;
  role: string;
  description: string;
}

interface User {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  jobTitle: string;
  bio: string;
  password: string;
  createdAt: string;
  savedJobs: Job[];
  appliedJobs: Job[];
}

interface CompanyInitials {
  [key: string]: string;
}

// Company initials for display
const companyInitials: CompanyInitials = {
  "Google": "G",
  "Amazon": "A",
  "Microsoft": "M"
};

// Enhanced job data
const jobs: Job[] = [
  { 
    id: 1, 
    title: "Frontend Developer", 
    company: "Google", 
    salary: "Rs. 10 LPA", 
    location: "Bangalore", 
    role: "Frontend",
    description: "Build amazing web interfaces"
  },
  { 
    id: 2, 
    title: "Backend Developer", 
    company: "Amazon", 
    salary: "Rs. 12 LPA", 
    location: "Hyderabad", 
    role: "Backend",
    description: "Build scalable backend systems"
  },
  { 
    id: 3, 
    title: "Fullstack Engineer", 
    company: "Microsoft", 
    salary: "Rs. 15 LPA", 
    location: "Chennai", 
    role: "Fullstack",
    description: "Work on cutting-edge projects"
  },
  { 
    id: 4, 
    title: "UI Developer", 
    company: "Google", 
    salary: "Rs. 9 LPA", 
    location: "Pune", 
    role: "Frontend",
    description: "Create beautiful user experiences"
  },
  { 
    id: 5, 
    title: "API Developer", 
    company: "Amazon", 
    salary: "Rs. 11 LPA", 
    location: "Delhi", 
    role: "Backend",
    description: "Design robust APIs"
  },
  { 
    id: 6, 
    title: "DevOps Engineer", 
    company: "Google", 
    salary: "Rs. 14 LPA", 
    location: "Bangalore", 
    role: "DevOps",
    description: "Manage cloud infrastructure and deployment"
  },
  { 
    id: 7, 
    title: "Data Scientist", 
    company: "Amazon", 
    salary: "Rs. 16 LPA", 
    location: "Hyderabad", 
    role: "Data Science",
    description: "Build machine learning models for product optimization"
  },
  { 
    id: 8, 
    title: "React Developer", 
    company: "Microsoft", 
    salary: "Rs. 13 LPA", 
    location: "Mumbai", 
    role: "Frontend",
    description: "Create interactive user interfaces with React"
  },
  { 
    id: 9, 
    title: "QA Engineer", 
    company: "Google", 
    salary: "Rs. 8 LPA", 
    location: "Pune", 
    role: "QA",
    description: "Ensure product quality through testing"
  },
  { 
    id: 10, 
    title: "Cloud Architect", 
    company: "Microsoft", 
    salary: "Rs. 18 LPA", 
    location: "Chennai", 
    role: "Cloud",
    description: "Design and implement scalable cloud solutions"
  }
];

let currentUser: User | null = null;

const jobContainer = document.getElementById("jobContainer") as HTMLElement;
const savedContainer = document.getElementById("savedContainer") as HTMLElement;
const appliedContainer = document.getElementById("appliedContainer") as HTMLElement;
const searchInput = document.getElementById("search") as HTMLInputElement;
const companyFilter = document.getElementById("companyFilter") as HTMLSelectElement;
const roleFilter = document.getElementById("roleFilter") as HTMLSelectElement;

// User management functions
function saveCurrentUser(): void {
  if (currentUser) {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    let users = getAllUsers().filter((u: User) => u.email !== currentUser!.email);
    users.push(currentUser);
    localStorage.setItem("users", JSON.stringify(users));
  }
}

function getAllUsers(): User[] {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
}

function saveUser(user: User): void {
  user.savedJobs = [];
  user.appliedJobs = [];
  let users = getAllUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

function findUser(email: string): User | undefined {
  const users = getAllUsers();
  return users.find((u: User) => u.email === email);
}

// Validation functions
function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone: string): boolean {
  const re = /^\d{10}$/;
  return re.test(phone);
}

// Render functions
function renderJobs(jobList: Job[], container?: HTMLElement): void {
  const target = container || jobContainer;
  target.innerHTML = "";
  
  if (jobList.length === 0) {
    target.innerHTML = `<div class="empty">No positions match your search</div>`;
    return;
  }

  jobList.forEach((job: Job, index: number) => {
    const isSaved = currentUser && currentUser.savedJobs && currentUser.savedJobs.some((j: Job) => j.id === job.id);
    const isApplied = currentUser && currentUser.appliedJobs && currentUser.appliedJobs.some((j: Job) => j.id === job.id);
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${index * 0.05}s`;

    const initial = companyInitials[job.company] || "C";

    card.innerHTML = `
      <div class="card-header">
        <div class="logo">${initial}</div>
        <div class="card-title">${job.title}</div>
      </div>
      <div class="card-content">
        <div class="card-company">${job.company}</div>
        <div class="card-meta">
          <div class="meta-item">
            <span>Location:</span>
            <span>${job.location}</span>
          </div>
          <div class="meta-item">
            <span>Salary:</span>
            <strong>${job.salary}</strong>
          </div>
        </div>
        <div class="role-badge">${job.role}</div>
        <div class="salary-badge">${job.salary}</div>
      </div>
      <div class="card-footer">
        <button class="btn-card ${isSaved ? 'saved' : ''}" onclick="toggleSave(${job.id})">
          ${isSaved ? 'Saved' : 'Save'}
        </button>
        <button class="btn-card btn-apply ${isApplied ? 'saved' : ''}" onclick="handleApply(${job.id})">
          ${isApplied ? 'Applied' : 'Apply'}
        </button>
      </div>
    `;
    target.appendChild(card);
  });
}

function renderSavedJobs(): void {
  if (!currentUser || !currentUser.savedJobs) {
    savedContainer.innerHTML = `<div class="empty">No saved jobs yet. Start saving jobs you're interested in!</div>`;
    return;
  }
  renderJobs(currentUser.savedJobs, savedContainer);
}

function renderAppliedJobs(): void {
  if (!currentUser || !currentUser.appliedJobs) {
    appliedContainer.innerHTML = `<div class="empty">No applied jobs yet. Apply to positions to track them here!</div>`;
    return;
  }
  renderJobs(currentUser.appliedJobs, appliedContainer);
}

// Modal functions
function openAuthModal(type: string): void {
  const modal = document.getElementById("authModal") as HTMLElement;
  const loginForm = document.getElementById("loginForm") as HTMLElement;
  const signupForm = document.getElementById("signupForm") as HTMLElement;
  
  modal.style.display = "flex";
  
  if (type === "login") {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
  } else {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
  }
}

function closeAuthModal(): void {
  const modal = document.getElementById("authModal") as HTMLElement;
  modal.style.display = "none";
}

// Authentication handlers
(window as any).handleLogin = function(e: Event): void {
  e.preventDefault();
  const email = (document.getElementById("loginEmail") as HTMLInputElement).value.trim();
  const password = (document.getElementById("loginPassword") as HTMLInputElement).value;

  // Validation
  if (!email) {
    alert("Please enter your email address");
    return;
  }

  if (!validateEmail(email)) {
    alert("Please enter a valid email address");
    return;
  }

  if (!password) {
    alert("Please enter your password");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  const user = findUser(email);
  if (user && user.password === password) {
    currentUser = user;
    if (!currentUser.savedJobs) currentUser.savedJobs = [];
    if (!currentUser.appliedJobs) currentUser.appliedJobs = [];
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    updateAuthUI();
    renderJobs(jobs);
    renderSavedJobs();
    renderAppliedJobs();
    closeAuthModal();
    alert("Welcome back!");
    (document.getElementById("loginEmail") as HTMLInputElement).value = "";
    (document.getElementById("loginPassword") as HTMLInputElement).value = "";
  } else {
    alert("Invalid email or password");
  }
};

(window as any).handleSignup = function(e: Event): void {
  e.preventDefault();
  const firstName = (document.getElementById("signupFirstName") as HTMLInputElement).value.trim();
  const lastName = (document.getElementById("signupLastName") as HTMLInputElement).value.trim();
  const email = (document.getElementById("signupEmail") as HTMLInputElement).value.trim();
  const phone = (document.getElementById("signupPhone") as HTMLInputElement).value.trim();
  const experience = (document.getElementById("signupExperience") as HTMLSelectElement).value;
  const jobTitle = (document.getElementById("signupJobTitle") as HTMLInputElement).value.trim();
  const bio = (document.getElementById("signupBio") as HTMLTextAreaElement).value.trim();
  const password = (document.getElementById("signupPassword") as HTMLInputElement).value;
  const confirm = (document.getElementById("signupConfirm") as HTMLInputElement).value;
  const terms = (document.getElementById("signupTerms") as HTMLInputElement).checked;

  if (!firstName || !lastName) {
    alert("Please enter your first and last name");
    return;
  }

  if (!validateEmail(email)) {
    alert("Please enter a valid email address");
    return;
  }

  if (!validatePhone(phone)) {
    alert("Please enter a valid 10-digit phone number");
    return;
  }

  if (!experience) {
    alert("Please select your experience level");
    return;
  }

  if (!jobTitle) {
    alert("Please enter your desired job title");
    return;
  }

  if (!bio) {
    alert("Please tell us about yourself");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long");
    return;
  }

  if (password !== confirm) {
    alert("Passwords don't match!");
    return;
  }

  if (!terms) {
    alert("Please agree to the Terms and Conditions");
    return;
  }

  if (findUser(email)) {
    alert("Email already registered!");
    return;
  }

  const newUser: User = {
    firstName,
    lastName,
    fullName: firstName + " " + lastName,
    email,
    phone,
    experience,
    jobTitle,
    bio,
    password,
    createdAt: new Date().toLocaleDateString(),
    savedJobs: [],
    appliedJobs: []
  };

  saveUser(newUser);
  currentUser = newUser;
  if (!currentUser.savedJobs) currentUser.savedJobs = [];
  if (!currentUser.appliedJobs) currentUser.appliedJobs = [];
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  updateAuthUI();
  renderJobs(jobs);
  renderSavedJobs();
  renderAppliedJobs();
  closeAuthModal();
  alert("Account created successfully!");
  
  // Reset form
  (document.getElementById("signupFirstName") as HTMLInputElement).value = "";
  (document.getElementById("signupLastName") as HTMLInputElement).value = "";
  (document.getElementById("signupEmail") as HTMLInputElement).value = "";
  (document.getElementById("signupPhone") as HTMLInputElement).value = "";
  (document.getElementById("signupExperience") as HTMLSelectElement).value = "";
  (document.getElementById("signupJobTitle") as HTMLInputElement).value = "";
  (document.getElementById("signupBio") as HTMLTextAreaElement).value = "";
  (document.getElementById("signupPassword") as HTMLInputElement).value = "";
  (document.getElementById("signupConfirm") as HTMLInputElement).value = "";
  (document.getElementById("signupTerms") as HTMLInputElement).checked = false;
};

(window as any).logout = function(): void {
  currentUser = null;
  localStorage.removeItem("currentUser");
  updateAuthUI();
  renderJobs(jobs);
  renderSavedJobs();
  renderAppliedJobs();
  alert("Logged out successfully!");
};

function updateAuthUI(): void {
  const loginBtn = document.querySelector(".btn-login") as HTMLElement;
  const signupBtn = document.querySelector(".btn-signup") as HTMLElement;
  const logoutBtn = document.getElementById("logoutBtn") as HTMLElement;
  const userInfo = document.getElementById("userInfo") as HTMLElement;

  if (currentUser) {
    loginBtn.style.display = "none";
    signupBtn.style.display = "none";
    logoutBtn.style.display = "block";
    userInfo.style.display = "block";
    userInfo.textContent = "Welcome, " + currentUser.firstName + "!";
  } else {
    loginBtn.style.display = "block";
    signupBtn.style.display = "block";
    logoutBtn.style.display = "none";
    userInfo.style.display = "none";
  }
}

(window as any).openAuthModal = openAuthModal;
(window as any).closeAuthModal = closeAuthModal;
(window as any).updateAuthUI = updateAuthUI;
(window as any).renderSavedJobs = renderSavedJobs;
(window as any).renderAppliedJobs = renderAppliedJobs;

// Save and Apply functions
(window as any).toggleSave = function(id: number): void {
  if (!currentUser) {
    openAuthModal("login");
    return;
  }

  if (!currentUser.savedJobs) currentUser.savedJobs = [];
  
  const exists = currentUser.savedJobs.some((j: Job) => j.id === id);
  if (exists) {
    currentUser.savedJobs = currentUser.savedJobs.filter((j: Job) => j.id !== id);
  } else {
    const job = jobs.find((j: Job) => j.id === id);
    if (job) currentUser.savedJobs.push(job);
  }
  
  saveCurrentUser();
  renderJobs(jobs);
  renderSavedJobs();
};

(window as any).handleApply = function(id: number): void {
  if (!currentUser) {
    openAuthModal("login");
    return;
  }

  if (!currentUser.appliedJobs) currentUser.appliedJobs = [];
  
  const exists = currentUser.appliedJobs.some((j: Job) => j.id === id);
  if (!exists) {
    const job = jobs.find((j: Job) => j.id === id);
    if (job) {
      currentUser.appliedJobs.push(job);
      saveCurrentUser();
      alert("Application submitted for " + job.title + "!");
    }
  }
  
  renderJobs(jobs);
  renderAppliedJobs();
};

// Filter Logic
function filterJobs(): void {
  const search = searchInput.value.toLowerCase();
  const company = companyFilter.value;
  const role = roleFilter.value;

  const filtered = jobs.filter((job: Job) =>
    job.title.toLowerCase().includes(search) &&
    job.description.toLowerCase().includes(search) &&
    (company === "All" || job.company === company) &&
    (role === "All" || job.role === role)
  );

  renderJobs(filtered);
}

// Reset Filters
(window as any).resetFilters = function(): void {
  searchInput.value = "";
  companyFilter.value = "All";
  roleFilter.value = "All";
  renderJobs(jobs);
};

// Section Navigation
(window as any).showSection = function(sectionId: string): void {
  (document.getElementById("jobs") as HTMLElement).style.display = "none";
  (document.getElementById("saved") as HTMLElement).style.display = "none";
  (document.getElementById("applied") as HTMLElement).style.display = "none";
  
  (document.getElementById(sectionId) as HTMLElement).style.display = "block";
  
  window.scrollTo(0, 0);
};

// Event Listeners
searchInput.addEventListener("input", filterJobs);
companyFilter.addEventListener("change", filterJobs);
roleFilter.addEventListener("change", filterJobs);

// Close modal when clicking outside
(document.getElementById("authModal") as HTMLElement).addEventListener("click", function(e: MouseEvent) {
  if (e.target === this) {
    closeAuthModal();
  }
});

// Initialize
updateAuthUI();
renderJobs(jobs);
renderSavedJobs();
renderAppliedJobs();
