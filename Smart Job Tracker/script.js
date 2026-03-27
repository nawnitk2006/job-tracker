let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// ADD JOB
function addJob() {
  let company = document.getElementById("company").value;
  let role = document.getElementById("role").value;
  let status = document.getElementById("status").value;
  let date = document.getElementById("date").value;
  let interviewDate = document.getElementById("interviewDate").value;
  let link = document.getElementById("link").value;

  if (!company || !role) {
    alert("Company and Role are required!");
    return;
  }

  let job = { company, role, status, date, interviewDate, link };

  jobs.push(job);
  localStorage.setItem("jobs", JSON.stringify(jobs));

  displayJobs();
  showUpcoming();
  showStats();
  clearForm();
}

// DISPLAY
function displayJobs(data = jobs) {
  let jobList = document.getElementById("job-list");
  jobList.innerHTML = "";

  data.forEach((job, index) => {
    let div = document.createElement("div");
    div.className = "job-card";

    div.innerHTML = `
      <h3>${job.company}</h3>
      <p><b>Role:</b> ${job.role}</p>
      <p class="status-${job.status}"><b>Status:</b> ${job.status}</p>
      <p><b>Applied:</b> ${job.date || "N/A"}</p>
      <p><b>Interview:</b> ${job.interviewDate || "N/A"}</p>
      ${job.link ? `<a href="${job.link}" target="_blank">View Link</a>` : "No Link"}
      <br><br>
      <button onclick="editJob(${index})">Edit</button>
      <button onclick="deleteJob(${index})">Delete</button>
    `;

    jobList.appendChild(div);
  });
}

// DELETE
function deleteJob(index) {
  jobs.splice(index, 1);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  displayJobs();
  showUpcoming();
  showStats();
}

// EDIT
function editJob(index) {
  let job = jobs[index];

  document.getElementById("company").value = job.company;
  document.getElementById("role").value = job.role;
  document.getElementById("status").value = job.status;
  document.getElementById("date").value = job.date;
  document.getElementById("interviewDate").value = job.interviewDate;
  document.getElementById("link").value = job.link;

  jobs.splice(index, 1);
  localStorage.setItem("jobs", JSON.stringify(jobs));

  displayJobs();
  showUpcoming();
  showStats();
}

// FILTER
function filterJobs(status) {
  if (status === "All") {
    displayJobs();
  } else {
    displayJobs(jobs.filter(j => j.status === status));
  }
}

// UPCOMING
function showUpcoming() {
  let today = new Date();
  let upcomingDiv = document.getElementById("upcoming");
  upcomingDiv.innerHTML = "";

  jobs.forEach(job => {
    if (job.interviewDate) {
      let interview = new Date(job.interviewDate);
      let diff = (interview - today) / (1000 * 60 * 60 * 24);

      if (diff >= 0 && diff <= 1) {
        upcomingDiv.innerHTML += `
          <p style="background:#f8d7da; color:red;">
          🔴 URGENT: ${job.company} interview tomorrow
          </p>
        `;
      } else if (diff > 1 && diff <= 3) {
        upcomingDiv.innerHTML += `
          <p style="background:#fff3cd;">
          ⚠️ ${job.company} interview soon
          </p>
        `;
      }
    }
  });
}

// STATS
function showStats() {
  let total = jobs.length;
  let applied = jobs.filter(j => j.status === "Applied").length;
  let interview = jobs.filter(j => j.status === "Interview").length;
  let offer = jobs.filter(j => j.status === "Offer").length;

  document.getElementById("stats").innerHTML = `
    Total: ${total} | Applied: ${applied} | Interview: ${interview} | Offer: ${offer}
  `;
}

// CLEAR FORM
function clearForm() {
  document.getElementById("company").value = "";
  document.getElementById("role").value = "";
  document.getElementById("date").value = "";
  document.getElementById("interviewDate").value = "";
  document.getElementById("link").value = "";
}

// LOAD
displayJobs();
showUpcoming();
showStats();