
const projectList = document.getElementById("projectList");
const projectForm = document.getElementById("projectForm");
const search = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");

const defaultProjects = [
  {
    id: 1,
    title: "Student Management System",
    category: "Web Development",
    skills: "HTML, CSS, JavaScript",
    description: "Create a platform to manage student records, attendance and academic details.",
    owner: "Rahul"
  },
  {
    id: 2,
    title: "AI Chatbot Assistant",
    category: "Artificial Intelligence",
    skills: "Python, Machine Learning",
    description: "Develop an intelligent chatbot to help students with academic questions.",
    owner: "Priya"
  },
  {
    id: 3,
    title: "Campus Connect App",
    category: "App Development",
    skills: "JavaScript, UI Design",
    description: "Build an app that connects students and shares campus updates.",
    owner: "Arun"
  },
  {
    id: 4,
    title: "Online Learning Platform",
    category: "Web Development",
    skills: "HTML, CSS, JavaScript",
    description: "Create an interactive learning platform with courses and resources.",
    owner: "Sneha"
  }
];

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

let projects = loadData("projects", defaultProjects);
let requests = loadData("requests", []);

function saveData() {
  localStorage.setItem("projects", JSON.stringify(projects));
  localStorage.setItem("requests", JSON.stringify(requests));
}

// DISPLAY PROJECTS

function displayProjects() {
  projectList.replaceChildren();

  const keyword = search.value.toLowerCase().trim();
  const category = categoryFilter.value;

  const filteredProjects = projects.filter(project => {
    const matchesSearch =
      `${project.title} ${project.skills} ${project.description} ${project.owner}`
        .toLowerCase().includes(keyword);

    const matchesCategory =
      category === "All" || project.category === category;

    return matchesSearch && matchesCategory;
  });

  if (filteredProjects.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "🔍 No projects found. Try another search!";
    projectList.appendChild(empty);
    return;
  }

  filteredProjects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const categoryTag = document.createElement("span");
    categoryTag.className = "category-tag";
    categoryTag.textContent = project.category;

    top.appendChild(categoryTag);

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const owner = document.createElement("p");
    owner.textContent = "👤 Posted by: " + project.owner;

    const skills = document.createElement("div");

    project.skills.split(",").forEach(skill => {
      const tag = document.createElement("span");
      tag.className = "skill-tag";
      tag.textContent = skill.trim();
      skills.appendChild(tag);
    });

    const button = document.createElement("button");
    button.className = "primary-btn";

    const alreadyRequested = requests.some(
      request => request.projectId === project.id
    );

    button.textContent = alreadyRequested
      ? "Request Submitted ✓"
      : "Request to Join →";

    button.disabled = alreadyRequested;

    button.addEventListener("click", () => {
      const request = {
        id: Date.now(),
        projectId: project.id,
        projectTitle: project.title,
        status: "Pending"
      };

      requests.push(request);
      saveData();

      displayProjects();
      displayRequests();
      updateStatistics();

      alert("Your join request has been submitted!");
    });

    card.append(top, title, description, owner, skills, button);
    projectList.appendChild(card);
  });
}

// PUBLISH PROJECT

projectForm.addEventListener("submit", event => {
  event.preventDefault();

  const project = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value,
    skills: document.getElementById("skills").value.trim(),
    description: document.getElementById("description").value.trim(),
    owner: document.getElementById("owner").value.trim()
  };

  projects.unshift(project);

  saveData();
  projectForm.reset();

  search.value = "";
  categoryFilter.value = "All";

  displayProjects();
  updateStatistics();

  document.getElementById("explore").scrollIntoView({
    behavior: "smooth"
  });

  alert("Your project was published successfully!");
});

// DISPLAY REQUESTS

function displayRequests() {
  const requestList = document.getElementById("requestList");
  requestList.replaceChildren();

  if (requests.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "🤝 You haven't joined any projects yet.";
    requestList.appendChild(empty);
    return;
  }

  requests.forEach(request => {
    const card = document.createElement("div");
    card.className = "request-card";

    const info = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = request.projectTitle;

    const description = document.createElement("p");
    description.textContent = "Your join request";

    info.append(title, description);

    const status = document.createElement("span");
    status.className = "pending";
    status.textContent = request.status;

    card.append(info, status);
    requestList.appendChild(card);
  });
}

// UPDATE DASHBOARD STATISTICS

function updateStatistics() {
  document.getElementById("totalProjects").textContent =
    projects.length;

  document.getElementById("totalRequests").textContent =
    requests.length;

  document.getElementById("pendingRequests").textContent =
    requests.filter(request => request.status === "Pending").length;
}

// SEARCH AND FILTER

search.addEventListener("input", displayProjects);
categoryFilter.addEventListener("change", displayProjects);

// NAVIGATION ACTIVE STATE

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// INITIALIZE APPLICATION

displayProjects();
displayRequests();
updateStatistics();
