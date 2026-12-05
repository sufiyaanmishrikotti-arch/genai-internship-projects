let jobs = [];

const form = document.getElementById("jobForm");

async function loadJobs() {
  const data = await chrome.storage.local.get("jobs");
  jobs = data.jobs || [];
  renderJobs();
}

async function saveJobs() {
  await chrome.storage.local.set({ jobs });
  renderJobs();
}

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const job = {
    id: Date.now().toString(),
    role: document.getElementById("role").value,
    company: document.getElementById("company").value,
    link: document.getElementById("link").value,
    deadline: document.getElementById("deadline").value,
    status: "Saved"
  };

  jobs.push(job);
  await saveJobs();
  form.reset();

  alert("Job saved successfully!");
});

function renderJobs() {
  document.querySelectorAll(".cards").forEach(area => {
    area.innerHTML = "";
  });

  const search = document.getElementById("search").value.toLowerCase();

  jobs
    .filter(job =>
      job.role.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search)
    )
    .forEach(job => {
      const card = document.createElement("div");
      card.className = "job-card";
      card.draggable = true;

      card.innerHTML = `
        <h4></h4>
        <p class="company"></p>
        <p class="deadline"></p>
        <p class="job-link"></p>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      `;

      card.querySelector("h4").textContent = job.role;
      card.querySelector(".company").textContent = job.company;
      card.querySelector(".deadline").textContent =
        "Deadline: " + (job.deadline || "Not specified");

      if (job.link) {
        const link = document.createElement("a");
        link.href = job.link;
        link.textContent = "Open Job";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.querySelector(".job-link").appendChild(link);
      }

      card.querySelector(".edit-btn").addEventListener("click", () => {
        editJob(job.id);
      });

      card.querySelector(".delete-btn").addEventListener("click", () => {
        deleteJob(job.id);
      });

      card.addEventListener("dragstart", event => {
        event.dataTransfer.setData("jobId", job.id);
      });

      const column = document.querySelector(
        `.column[data-status="${job.status}"] .cards`
      );

      if (column) column.appendChild(card);
    });
}

function editJob(id) {
  const job = jobs.find(item => item.id === id);
  if (!job) return;

  const role = prompt("Edit job role:", job.role);
  if (role === null) return;

  const company = prompt("Edit company:", job.company);
  if (company === null) return;

  const link = prompt("Edit job link:", job.link);
  if (link === null) return;

  const deadline = prompt(
    "Edit deadline (YYYY-MM-DD):",
    job.deadline
  );
  if (deadline === null) return;

  Object.assign(job, {
    role: role.trim(),
    company: company.trim(),
    link: link.trim(),
    deadline: deadline.trim()
  });

  saveJobs();
}

function deleteJob(id) {
  if (!confirm("Are you sure you want to delete this job?")) return;

  jobs = jobs.filter(job => job.id !== id);
  saveJobs();
}

document.getElementById("search").addEventListener("input", renderJobs);

document.querySelectorAll(".column").forEach(column => {
  column.addEventListener("dragover", event => {
    event.preventDefault();
  });

  column.addEventListener("drop", event => {
    event.preventDefault();

    const id = event.dataTransfer.getData("jobId");
    const job = jobs.find(item => item.id === id);

    if (job) {
      job.status = column.dataset.status;
      saveJobs();
    }
  });
});

loadJobs();
document.getElementById("exportBtn").addEventListener("click", () => {
  const headers = ["Role", "Company", "Link", "Deadline", "Status"];

  const rows = jobs.map(job => [
    job.role,
    job.company,
    job.link,
    job.deadline,
    job.status
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(value =>
      '"' + String(value || "").replace(/"/g, '""') + '"'
    ).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Job_Applications.csv";
  link.click();

  URL.revokeObjectURL(url);
});