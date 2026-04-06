"use strict";

// Company initials for display
const companyInitials = {
  "Google": "G",
  "Amazon": "A",
  "Microsoft": "M"
};

// Enhanced job data
const jobs = [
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

let currentUser = null;

const jobContainer = document.getElementById("jobContainer");
const savedContainer = document.getElementById("savedContainer");
const searchInput = document.getElementById("search");
const companyFilter = document.getElementById("companyFilter");
const roleFilter = document.getElementById("roleFilter");

/* Local Storage Functions */
function saveCurrentUser() {
    if (currentUser) {
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        let users = getAllUsers().filter(u => u.email !== currentUser.email);
        users.push(currentUser);
        localStorage.setItem("users", JSON.stringify(users));
    }
}

function getAllUsers() {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
}

function saveUser(user) {
    user.savedJobs = [];
    user.appliedJobs = [];
    let users = getAllUsers();
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
}

function findUser(email) {
    const users = getAllUsers();
    return users.find(u => u.email === email);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/[^\d]/g, ''));
}

/* Auth Modal Functions */
window.openAuthModal = function(type) {
    const modal = document.getElementById("authModal");
    modal.classList.add("active");
    switchAuthForm(type);
};

window.closeAuthModal = function() {
    const modal = document.getElementById("authModal");
    modal.classList.remove("active");
    document.getElementById("loginForm").classList.remove("active");
    document.getElementById("signupForm").classList.remove("active");
};

window.switchAuthForm = function(type) {
    if (type === "login") {
        document.getElementById("loginForm").classList.add("active");
        document.getElementById("signupForm").classList.remove("active");
    } else {
        document.getElementById("signupForm").classList.add("active");
        document.getElementById("loginForm").classList.remove("active");
    }
};

window.handleLogin = function(e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    // Validation
    if (!email) {
        alert("Please enter your email address");
        document.getElementById("loginEmail").focus();
        return;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email address");
        document.getElementById("loginEmail").focus();
        return;
    }

    if (!password) {
        alert("Please enter your password");
        document.getElementById("loginPassword").focus();
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        document.getElementById("loginPassword").focus();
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
        alert("Welcome back, " + user.fullName + "!");
        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPassword").value = "";
    } else {
        alert("Invalid email or password. Please check your credentials.");
        document.getElementById("loginPassword").value = "";
        document.getElementById("loginEmail").focus();
    }
};

window.handleSignup = function(e) {
    e.preventDefault();
    const firstName = document.getElementById("signupFirstName").value.trim();
    const lastName = document.getElementById("signupLastName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const phone = document.getElementById("signupPhone").value.trim();
    const experience = document.getElementById("signupExperience").value;
    const jobTitle = document.getElementById("signupJobTitle").value.trim();
    const bio = document.getElementById("signupBio").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;
    const terms = document.getElementById("signupTerms").checked;

    if (!firstName || !lastName) {
        alert("Please enter your first and last name");
        document.getElementById("signupFirstName").focus();
        return;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email address (e.g., user@example.com)");
        document.getElementById("signupEmail").focus();
        return;
    }

    if (!validatePhone(phone)) {
        alert("Please enter a valid 10-digit phone number");
        document.getElementById("signupPhone").focus();
        return;
    }

    if (!experience) {
        alert("Please select your experience level");
        document.getElementById("signupExperience").focus();
        return;
    }

    if (!jobTitle) {
        alert("Please enter your desired job title");
        document.getElementById("signupJobTitle").focus();
        return;
    }

    if (!bio) {
        alert("Please tell us about yourself (minimum 10 characters recommended)");
        document.getElementById("signupBio").focus();
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long");
        document.getElementById("signupPassword").focus();
        return;
    }

    if (password !== confirm) {
        alert("Passwords don't match! Please re-enter.");
        document.getElementById("signupPassword").value = "";
        document.getElementById("signupConfirm").value = "";
        document.getElementById("signupPassword").focus();
        return;
    }

    if (!terms) {
        alert("Please agree to the Terms and Conditions to continue");
        return;
    }

    if (findUser(email)) {
        alert("This email is already registered! Please use a different email or try logging in.");
        document.getElementById("signupEmail").focus();
        return;
    }

    const newUser = {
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
    alert("Account created successfully! Welcome to CareerHub, " + firstName + "!");
    
    // Reset form
    document.getElementById("signupFirstName").value = "";
    document.getElementById("signupLastName").value = "";
    document.getElementById("signupEmail").value = "";
    document.getElementById("signupPhone").value = "";
    document.getElementById("signupExperience").value = "";
    document.getElementById("signupJobTitle").value = "";
    document.getElementById("signupBio").value = "";
    document.getElementById("signupPassword").value = "";
    document.getElementById("signupConfirm").value = "";
    document.getElementById("signupTerms").checked = false;
};

window.logout = function() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    updateAuthUI();
    renderJobs(jobs);
    renderSavedJobs();
    renderAppliedJobs();
    alert("Logged out successfully!");
};

function updateAuthUI() {
    const loginBtn = document.querySelector(".btn-login");
    const signupBtn = document.querySelector(".btn-signup");
    const logoutBtn = document.getElementById("logoutBtn");
    const userInfo = document.getElementById("userInfo");

    if (currentUser) {
        loginBtn.style.display = "none";
        signupBtn.style.display = "none";
        logoutBtn.style.display = "block";
        userInfo.style.display = "block";
        userInfo.textContent = "Hello, " + currentUser.fullName;
    } else {
        loginBtn.style.display = "block";
        signupBtn.style.display = "block";
        logoutBtn.style.display = "none";
        userInfo.style.display = "none";
    }
}

/* Render Jobs with Enhanced Cards */
function renderJobs(jobList, container) {
    container.innerHTML = "";
    if (jobList.length === 0) {
        container.innerHTML = `<div class="empty">No positions match your search</div>`;
        return;
    }

    jobList.forEach((job, index) => {
        const isSaved = currentUser && currentUser.savedJobs && currentUser.savedJobs.some(j => j.id === job.id);
        const isApplied = currentUser && currentUser.appliedJobs && currentUser.appliedJobs.some(j => j.id === job.id);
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
        container.appendChild(card);
    });
}

function renderSavedJobs() {
    const container = document.getElementById("savedContainer");
    if (!currentUser || !currentUser.savedJobs) {
        container.innerHTML = `<div class="empty">No saved jobs yet. Start saving jobs you're interested in!</div>`;
        return;
    }
    renderJobs(currentUser.savedJobs, container);
}

function renderAppliedJobs() {
    const container = document.getElementById("appliedContainer");
    if (!currentUser || !currentUser.appliedJobs) {
        container.innerHTML = `<div class="empty">No applied jobs yet. Apply to positions to track them here!</div>`;
        return;
    }
    renderJobs(currentUser.appliedJobs, container);
}

/* Save Job */
window.toggleSave = function (id) {
    if (!currentUser) {
        openAuthModal("login");
        return;
    }

    if (!currentUser.savedJobs) currentUser.savedJobs = [];
    
    const exists = currentUser.savedJobs.some(j => j.id === id);
    if (exists) {
        currentUser.savedJobs = currentUser.savedJobs.filter(j => j.id !== id);
    } else {
        const job = jobs.find(j => j.id === id);
        if (job) currentUser.savedJobs.push(job);
    }
    
    saveCurrentUser();
    renderJobs(jobs, jobContainer);
    renderSavedJobs();
};

/* Apply Job */
window.handleApply = function (id) {
    if (!currentUser) {
        openAuthModal("login");
        return;
    }

    if (!currentUser.appliedJobs) currentUser.appliedJobs = [];
    
    const exists = currentUser.appliedJobs.some(j => j.id === id);
    if (!exists) {
        const job = jobs.find(j => j.id === id);
        if (job) {
            currentUser.appliedJobs.push(job);
            saveCurrentUser();
            alert("Application submitted for " + job.title + "!");
        }
    }
    
    renderJobs(jobs, jobContainer);
    renderAppliedJobs();
};

/* Filter Logic */
function filterJobs() {
    const search = searchInput.value.toLowerCase();
    const company = companyFilter.value;
    const role = roleFilter.value;

    const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(search) &&
        job.description.toLowerCase().includes(search) &&
        (company === "All" || job.company === company) &&
        (role === "All" || job.role === role)
    );

    renderJobs(filtered, jobContainer);
}

/* Reset Filters */
window.resetFilters = function () {
    searchInput.value = "";
    companyFilter.value = "All";
    roleFilter.value = "All";
    renderJobs(jobs, jobContainer);
};

/* Section Navigation */
window.showSection = function(sectionId) {
    // Hide all sections
    document.getElementById("jobs").style.display = "none";
    document.getElementById("saved").style.display = "none";
    document.getElementById("applied").style.display = "none";
    
    // Show selected section
    document.getElementById(sectionId).style.display = "block";
    
    // Scroll to top
    window.scrollTo(0, 0);
};

/* Event Listeners */
searchInput.addEventListener("input", filterJobs);
companyFilter.addEventListener("change", filterJobs);
roleFilter.addEventListener("change", filterJobs);

// Close modal when clicking outside
document.getElementById("authModal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeAuthModal();
    }
});

/* Initialize - DO NOT auto-login users */
updateAuthUI();
renderJobs(jobs, jobContainer);
renderSavedJobs();
renderAppliedJobs();
