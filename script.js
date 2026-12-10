
const form = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");
const requestList = document.getElementById("requestList");
const search = document.getElementById("search");

let projects = JSON.parse(
  localStorage.getItem("projects")
) || [
  {
    id: 1,
    title: "Student Management System",
    skills: "HTML, CSS, JavaScript",
    description: "Build a student management website."
  },
  {
    id: 2,
    title: "Online Learning Platform",
    skills: "JavaScript, UI Design",
    description: "Create an online learning portal."
  }
];

let requests = JSON.parse(
  localStorage.getItem("requests")
) || [];

function saveData() {
  localStorage.setItem("projects", JSON.stringify(projects));
  localStorage.setItem("requests", JSON.stringify(requests));
}

function displayProjects() {
  const keyword = search.value.toLowerCase();

  const filtered = projects.filter(project =>
    (project.title + " " + project.skills + " " +
    project.description).toLowerCase().includes(keyword)
  );

  projectList.innerHTML = "";

  if (filtered.length === 0) {
    projectList.textContent = "No projects found.";
    return;
  }

  filtered.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const skills = document.createElement("p");
    skills.textContent = "Skills: " + project.skills;

    const button = document.createElement("button");
    button.textContent = "Request to Join";

    button.addEventListener("click", () => {
      if (requests.some(r => r.projectId === project.id)) {
        alert("You already requested to join this project.");
        return;
      }

      requests.push({
        projectId: project.id,
        projectTitle: project.title,
        status: "Pending"
      });

      saveData();
      displayRequests();
      alert("Join request submitted!");
    });

    card.append(title, description, skills, button);
    projectList.appendChild(card);
  });
}

function displayRequests() {
  requestList.innerHTML = "";

  if (requests.length === 0) {
    requestList.textContent = "No join requests yet.";
    return;
  }

  requests.forEach(request => {
    const item = document.createElement("p");
    item.textContent =
      request.projectTitle + " - " + request.status;
    requestList.appendChild(item);
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const project = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    skills: document.getElementById("skills").value.trim(),
    description: document.getElementById("description").value.trim()
  };

  projects.push(project);
  saveData();
  form.reset();
  displayProjects();
  alert("Project published successfully!");
});

search.addEventListener("input", displayProjects);

displayProjects();
displayRequests();
