let jobs = [];
const jobList = document.getElementById("job-list");

// 🔹 Fetch jobs from API
async function fetchJobs() {
  jobList.innerHTML = "Loading...";

  try {
    const res = await fetch("https://remotive.com/api/remote-jobs");
    const data = await res.json();

    jobs = data.jobs;
    displayJobs(jobs);
  } catch (error) {
    jobList.innerHTML = "Error loading jobs";
  }
}

// 🔹 Display jobs
function displayJobs(jobArray) {
  jobList.innerHTML = "";

  jobArray.forEach(job => {
    const div = document.createElement("div");
    div.classList.add("job");

    div.innerHTML = `
      <h3>${job.title}</h3>
      <p><b>Company:</b> ${job.company_name}</p>
      <p><b>Location:</b> ${job.candidate_required_location}</p>
      <button onclick="saveJob('${job.id}')">Save Job</button>
    `;

    jobList.appendChild(div);
  });
}

// 🔹 Search functionality
function searchJobs() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(value)
  );

  displayJobs(filtered);
}

// 🔹 Save job (localStorage)
function saveJob(id) {
  let saved = JSON.parse(localStorage.getItem("savedJobs")) || [];

  if (!saved.includes(id)) {
    saved.push(id);
    localStorage.setItem("savedJobs", JSON.stringify(saved));
    alert("Job Saved!");
  } else {
    alert("Already saved!");
  }
}

// 🔹 Call API on load
fetchJobs();
