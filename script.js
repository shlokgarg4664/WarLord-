let agentsData = [];
let filteredData = [];

fetch("https://valorant-api.com/v1/agents")
  .then(res => res.json())
  .then(data => {
    agentsData = data.data.filter(agent => agent.role);
    filteredData = agentsData;
    displayAgents(filteredData);
  });

function displayAgents(data) {
  const container = document.getElementById("agentsContainer");

  container.innerHTML = data.map(agent => `
    <div class="card">
      <img src="${agent.displayIcon}" />
      <h3>${agent.displayName}</h3>
      <p>${agent.role.displayName}</p>
    </div>
  `).join("");
}


document.getElementById("search").addEventListener("input", function() {
  const value = this.value.toLowerCase();

  filteredData = agentsData.filter(agent =>
    agent.displayName.toLowerCase().includes(value)
  );

  displayAgents(filteredData);
});



document.getElementById("roleFilter").addEventListener("change", function() {
  const role = this.value;

  if (role === "all") {
    filteredData = agentsData;
  } else {
    filteredData = agentsData.filter(agent =>
      agent.role.displayName === role
    );
  }

  displayAgents(filteredData);
});



document.getElementById("sortBtn").addEventListener("click", function() {
  filteredData = filteredData.sort((a, b) =>
    a.displayName.localeCompare(b.displayName)
  );

  displayAgents(filteredData);
});