const cveData = [
  {
    id: "CVE-2025-2919",
    title: "Remote code execution in cloud API gateway",
    vendor: "AetherCloud",
    product: "EdgeMesh",
    severity: "critical",
    score: 9.8,
    exploit: "known",
    published: "2025-03-12",
    tags: ["RCE", "Gateway", "Public exploit"]
  },
  {
    id: "CVE-2025-2774",
    title: "Privilege escalation in container runtime",
    vendor: "Dockwell",
    product: "Harbor Runtime",
    severity: "high",
    score: 8.6,
    exploit: "probable",
    published: "2025-03-09",
    tags: ["Container", "Kernel", "Patch available"]
  },
  {
    id: "CVE-2025-2631",
    title: "Authentication bypass via SSO misconfiguration",
    vendor: "NimbusID",
    product: "Sentry SSO",
    severity: "critical",
    score: 9.1,
    exploit: "known",
    published: "2025-03-05",
    tags: ["Auth", "SaaS", "Urgent"]
  },
  {
    id: "CVE-2025-2408",
    title: "SQL injection in analytics dashboard",
    vendor: "BlueMetric",
    product: "Pulse BI",
    severity: "high",
    score: 8.1,
    exploit: "probable",
    published: "2025-02-28",
    tags: ["Injection", "Data exfil"]
  },
  {
    id: "CVE-2025-2217",
    title: "Improper access control in OT gateway",
    vendor: "ForgeWorks",
    product: "OT Bridge",
    severity: "medium",
    score: 6.7,
    exploit: "none",
    published: "2025-02-26",
    tags: ["OT", "Network", "Monitoring"]
  },
  {
    id: "CVE-2025-2144",
    title: "Path traversal in firmware update service",
    vendor: "Helios",
    product: "Device Manager",
    severity: "high",
    score: 7.9,
    exploit: "known",
    published: "2025-02-23",
    tags: ["Firmware", "Supply chain"]
  },
  {
    id: "CVE-2025-2021",
    title: "Arbitrary file read in data pipeline",
    vendor: "Streamline",
    product: "Flow ETL",
    severity: "medium",
    score: 6.3,
    exploit: "probable",
    published: "2025-02-20",
    tags: ["Data", "Cloud", "Detection added"]
  },
  {
    id: "CVE-2025-1980",
    title: "SSRF in monitoring collectors",
    vendor: "OpsHalo",
    product: "SignalGrid",
    severity: "high",
    score: 8.2,
    exploit: "known",
    published: "2025-02-16",
    tags: ["SSRF", "Exploit observed"]
  },
  {
    id: "CVE-2025-1802",
    title: "Heap overflow in PDF rendering engine",
    vendor: "VectorFox",
    product: "DocView",
    severity: "critical",
    score: 9.0,
    exploit: "probable",
    published: "2025-02-12",
    tags: ["Browser", "Client", "Patch pending"]
  },
  {
    id: "CVE-2025-1722",
    title: "Information disclosure in VPN appliance",
    vendor: "NorthShield",
    product: "TunnelPro",
    severity: "medium",
    score: 5.9,
    exploit: "none",
    published: "2025-02-08",
    tags: ["VPN", "Telemetry"]
  },
  {
    id: "CVE-2025-1663",
    title: "Cross-site scripting in customer portal",
    vendor: "Salescape",
    product: "Client Hub",
    severity: "low",
    score: 4.2,
    exploit: "none",
    published: "2025-02-05",
    tags: ["XSS", "Customer facing"]
  },
  {
    id: "CVE-2025-1504",
    title: "Command injection in backup orchestrator",
    vendor: "DataNimbus",
    product: "VaultSync",
    severity: "critical",
    score: 9.4,
    exploit: "known",
    published: "2025-02-01",
    tags: ["Backup", "RCE", "Hotfix"]
  }
];

const table = document.querySelector("#cve-table");
const visibleCount = document.querySelector("#visible-count");
const totalCount = document.querySelector("#total-count");
const criticalCount = document.querySelector("#critical-count");
const searchInput = document.querySelector("#search");
const severitySelect = document.querySelector("#severity");
const exploitSelect = document.querySelector("#exploit");
const resetButton = document.querySelector("#reset");

const formatExploit = {
  known: "Known exploit",
  probable: "Probable exploit",
  none: "No exploit yet"
};

const severityColor = {
  critical: "var(--critical)",
  high: "var(--high)",
  medium: "var(--medium)",
  low: "var(--low)"
};

const filterData = () => {
  const query = searchInput.value.trim().toLowerCase();
  const severity = severitySelect.value;
  const exploit = exploitSelect.value;

  return cveData.filter((item) => {
    const matchesQuery =
      !query ||
      item.id.toLowerCase().includes(query) ||
      item.vendor.toLowerCase().includes(query) ||
      item.product.toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query);

    const matchesSeverity = severity === "all" || item.severity === severity;
    const matchesExploit = exploit === "all" || item.exploit === exploit;

    return matchesQuery && matchesSeverity && matchesExploit;
  });
};

const renderTable = () => {
  const filtered = filterData();

  table.innerHTML = "";

  filtered.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cve-row";

    row.innerHTML = `
      <div>
        <div class="cve-id">${item.id}</div>
        <div class="cve-meta">${item.published} • ${item.vendor}</div>
      </div>
      <div>
        <div>${item.title}</div>
        <div class="cve-tags">
          ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
      <div>
        <div class="severity" style="color: ${severityColor[item.severity]}">${item.severity}</div>
        <div class="cve-meta">CVSS ${item.score}</div>
      </div>
      <div>
        <div>${item.product}</div>
        <div class="cve-meta">${item.vendor}</div>
      </div>
      <div>
        <div>${formatExploit[item.exploit]}</div>
        <div class="cve-meta">Updated ${item.published}</div>
      </div>
    `;

    table.appendChild(row);
  });

  visibleCount.textContent = filtered.length.toString();
};

const updateStats = () => {
  totalCount.textContent = cveData.length.toString();
  const critical = cveData.filter((item) => item.severity === "critical").length;
  criticalCount.textContent = critical.toString();
};

const resetFilters = () => {
  searchInput.value = "";
  severitySelect.value = "all";
  exploitSelect.value = "all";
  renderTable();
};

[searchInput, severitySelect, exploitSelect].forEach((input) =>
  input.addEventListener("input", renderTable)
);

resetButton.addEventListener("click", resetFilters);

updateStats();
renderTable();
