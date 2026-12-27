// Dynamic Bilingual Animated SVG Diagrams for every Domain (D1-D8) & core sections
// Uses CSS custom properties so diagrams seamlessly adapt to Light, Balanced, and Dark themes.

window.DIAGRAMS = (function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrap(label, max = 16) {
    const words = String(label || "").split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      if ((cur + " " + w).trim().length <= max) {
        cur = (cur + " " + w).trim();
      } else {
        if (cur) lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 2);
  }

  function box(x, y, w, h, title, sub, accent = false) {
    const fill = accent ? "var(--accent-soft)" : "var(--bg-surface)";
    const stroke = accent ? "var(--accent)" : "var(--border-strong)";
    const tColor = accent ? "var(--accent-text)" : "var(--text-primary)";
    const lines = wrap(title, 18);
    const ty = lines.length === 1 ? y + h / 2 - (sub ? 5 : -4) : y + h / 2 - (sub ? 11 : 3);
    const tSvg = lines
      .map(
        (ln, i) =>
          `<text x="${x + w / 2}" y="${ty + i * 15}" text-anchor="middle" fill="${tColor}" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">${esc(ln)}</text>`
      )
      .join("");
    const subSvg = sub
      ? `<text x="${x + w / 2}" y="${y + h - 12}" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="10">${esc(sub)}</text>`
      : "";
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${accent ? 1.8 : 1.2}"/>
      ${tSvg}
      ${subSvg}
    </g>`;
  }

  function arrow(x1, y1, x2, y2, label = "") {
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const labelSvg = label
      ? `<text x="${midX}" y="${midY - 8}" text-anchor="middle" fill="var(--accent-text)" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">${esc(label)}</text>`
      : "";
    return `<g>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--accent)" stroke-width="2" class="flow-line" marker-end="url(#arrowHead)"/>
      ${labelSvg}
    </g>`;
  }

  function defs() {
    return `<defs>
      <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)"/>
      </marker>
    </defs>`;
  }

  // Domain-specific rich visual mental models
  function renderForSection(sec, chapter, lang) {
    const isUr = lang === "ur";
    const dId = chapter.domain_id;
    const sId = sec.id;

    // Special hero diagram for S1.1.1.1 (Client-Server & API)
    if (sId === "S1.1.1.1") {
      return svgFrame(
        `
        ${box(20, 48, 150, 74, isUr ? "Client (User)" : "Client (User)", isUr ? "Browser / App" : "Browser / Mobile")}
        ${arrow(170, 74, 240, 74, "HTTPS")}
        ${arrow(240, 96, 170, 96, "JSON")}
        ${box(240, 48, 165, 74, isUr ? "API Contract" : "API Contract", "POST /orders", true)}
        ${arrow(405, 85, 465, 85, isUr ? "Logic" : "Process")}
        ${box(465, 48, 145, 74, isUr ? "Server (24/7)" : "Server (24/7)", isUr ? "Backend Code" : "Backend Code")}
        ${arrow(610, 85, 655, 85, "SQL")}
        ${box(655, 48, 110, 74, "Database", isUr ? "Permanent" : "Persistent", true)}
        `,
        785,
        165,
        isUr
          ? "Client JSON request API ke zariye Server ko bhejta hai, aur Server data Database mein save karta hai."
          : "The Client sends a JSON request through an API to the Server, which saves persistent records in the Database."
      );
    }

    // Special diagram for D2 (System Design)
    if (dId === "D2") {
      return svgFrame(
        `
        ${box(16, 48, 115, 72, isUr ? "Users" : "Users", "Traffic")}
        ${arrow(131, 84, 178, 84, "TLS")}
        ${box(178, 48, 130, 72, "Load Balancer", "Gateway", true)}
        ${arrow(308, 70, 355, 50, "Route")}
        ${arrow(308, 98, 355, 118, "Route")}
        ${box(355, 18, 135, 56, isUr ? "App Server A" : "App Server A", "Stateless")}
        ${box(355, 96, 135, 56, isUr ? "App Server B" : "App Server B", "Stateless")}
        ${arrow(490, 46, 540, 46, "Fast")}
        ${box(540, 18, 110, 56, "Cache", "Redis", true)}
        ${arrow(490, 124, 540, 124, "Write")}
        ${box(540, 96, 110, 56, "Primary DB", "SQL / NoSQL")}
        ${arrow(650, 124, 682, 124, "Sync")}
        ${box(682, 96, 90, 56, "Replica", "Read")}
        `,
        788,
        172,
        isUr
          ? "Traffic Load Balancer se guzar kar servers, fast Cache aur Primary/Replica Databases tak pohnchta hai."
          : "Incoming traffic flows through a Load Balancer to stateless servers backed by a fast Cache and replicated Databases."
      );
    }

    // Special diagram for D3 (Cloud, Docker, Kubernetes)
    if (dId === "D3") {
      return svgFrame(
        `
        ${box(20, 46, 145, 76, "IaC / Config", "Terraform / YAML", true)}
        ${arrow(165, 84, 215, 84, "Build")}
        ${box(215, 46, 150, 76, isUr ? "Container Image" : "Container Image", "Docker")}
        ${arrow(365, 84, 415, 84, "Deploy")}
        ${box(415, 22, 165, 58, "Control Plane", "K8s Scheduler", true)}
        ${arrow(497, 80, 497, 100, "")}
        ${box(415, 100, 165, 54, "Worker Nodes", "Pods + Services")}
        ${arrow(580, 127, 632, 127, "Mount")}
        ${box(632, 96, 130, 60, "Persistent Vol", "PV / PVC")}
        `,
        780,
        172,
        isUr
          ? "Code Terraform se cloud banata hai, Docker container mein pack hota hai aur Kubernetes usay Worker Nodes par chalata hai."
          : "Infrastructure-as-Code provisions cloud resources, Docker packages the app, and Kubernetes orchestrates Pods with persistent storage."
      );
    }

    // Special diagram for D4 (DevOps & CI/CD & DORA)
    if (dId === "D4") {
      return svgFrame(
        `
        ${box(15, 48, 120, 72, "Code & PR", "Git Branch")}
        ${arrow(135, 84, 175, 84, "Push")}
        ${box(175, 48, 125, 72, "CI Build/Test", "Automated", true)}
        ${arrow(300, 84, 340, 84, "Pass")}
        ${box(340, 48, 125, 72, "Security Scan", "SAST / Image")}
        ${arrow(465, 84, 505, 84, "CD")}
        ${box(505, 48, 125, 72, "Safe Release", "Canary / Blue-Green", true)}
        ${arrow(630, 84, 668, 84, "Watch")}
        ${box(668, 48, 105, 72, "Observe", "Logs / SLO")}
        `,
        788,
        165,
        isUr
          ? "Har code push automatically build, test, scan aur safely deploy hota hai — logs aur SLOs ke saath."
          : "Every commit flows through automated CI testing, security scanning, progressive deployment, and live observability."
      );
    }

    // Special diagram for D5 (Cybersecurity — Defense in Depth)
    if (dId === "D5") {
      return svgFrame(
        `
        ${box(16, 48, 115, 72, isUr ? "Threat / User" : "Threat / User", "Internet")}
        ${arrow(131, 84, 172, 84, "Inspect")}
        ${box(172, 48, 130, 72, "Perimeter", "WAF / Firewall", true)}
        ${arrow(302, 84, 342, 84, "Verify")}
        ${box(342, 48, 130, 72, "Identity", "MFA / Zero Trust")}
        ${arrow(472, 84, 512, 84, "Protect")}
        ${box(512, 48, 130, 72, "App & Data", "Encryption", true)}
        ${arrow(642, 84, 680, 84, "Alert")}
        ${box(680, 48, 95, 72, "SOC / IR", "Monitor")}
        `,
        790,
        165,
        isUr
          ? "Defense in Depth ka matlab hai ek deewar nahi balke kai layers (Firewall, Identity, Encryption, SOC) ki hifazat."
          : "Defense in Depth protects systems with multiple independent layers: network controls, identity, encryption, and active SOC monitoring."
      );
    }

    // Special diagram for D6 (AI & Neural Networks)
    if (dId === "D6") {
      return svgFrame(
        `
        ${box(18, 48, 125, 72, isUr ? "Raw Data" : "Raw Data", "Clean & Split")}
        ${arrow(143, 84, 185, 84, "Features")}
        ${box(185, 48, 130, 72, "Input Layer", "Vectors", true)}
        ${arrow(315, 84, 355, 84, "Weights")}
        ${box(355, 48, 135, 72, "Hidden Layers", "Learn Patterns")}
        ${arrow(490, 84, 530, 84, "Loss")}
        ${box(530, 48, 120, 72, "Output", "Prediction", true)}
        ${arrow(650, 84, 685, 84, "Check")}
        ${box(685, 48, 88, 72, "Eval", "Metrics")}
        `,
        788,
        165,
        isUr
          ? "Data input layer se hidden layers tak jata hai, model pattern seekhta hai aur evaluation se accuracy check hoti hai."
          : "Data flows through input and hidden neural layers to learn patterns, produce predictions, and improve via evaluation feedback."
      );
    }

    // Special diagram for D7 (LLM Engineering, RAG & MCP)
    if (dId === "D7") {
      return svgFrame(
        `
        ${box(14, 48, 112, 72, "User Prompt", "Tokens")}
        ${arrow(126, 84, 165, 84, "Guard")}
        ${box(165, 48, 122, 72, "RAG Search", "Vector DB", true)}
        ${arrow(287, 84, 326, 84, "Context")}
        ${box(326, 48, 132, 72, "LLM Engine", "Inference", true)}
        ${arrow(458, 84, 497, 84, "JSON-RPC")}
        ${box(497, 48, 126, 72, "MCP Tools", "External APIs")}
        ${arrow(623, 84, 662, 84, "Eval")}
        ${box(662, 48, 112, 72, "Safe Reply", "Citations")}
        `,
        788,
        165,
        isUr
          ? "User ka prompt RAG context aur MCP tools ke zariye LLM se guzar kar verified, safe jawab banata hai."
          : "A user prompt is grounded with RAG retrieval, routed through the LLM and MCP tools, evaluated for safety, and returned with citations."
      );
    }

    // Special diagram for D8 (Full-Stack Synthesis)
    if (dId === "D8") {
      return svgFrame(
        `
        ${box(14, 20, 125, 58, "D1 Web & API", "Client/Server")}
        ${box(160, 20, 125, 58, "D2 Scale", "Cache/Queue", true)}
        ${box(306, 20, 125, 58, "D3 Cloud/K8s", "Containers")}
        ${box(452, 20, 125, 58, "D4 DevOps/SRE", "CI/CD & SLO", true)}
        ${box(598, 20, 140, 58, "D5 Security", "Zero Trust")}
        ${arrow(139, 49, 160, 49, "")}
        ${arrow(285, 49, 306, 49, "")}
        ${arrow(431, 49, 452, 49, "")}
        ${arrow(577, 49, 598, 49, "")}
        ${box(195, 102, 185, 56, "D6 Neural Models", "Embeddings / ML", true)}
        ${arrow(380, 130, 420, 130, "Powers")}
        ${box(420, 102, 195, 56, "D7 LLM + RAG + MCP", "Production AI")}
        `,
        754,
        172,
        isUr
          ? "Tamam 8 domains mil kar ek real-world production AI application chalate hain."
          : "All 8 engineering domains work together inside a single reliable, secure production AI application."
      );
    }

    // Generic clean 4-step subtopic pipeline for remaining D1 sections
    const subs = (sec.subtopics && sec.subtopics.length ? sec.subtopics : [sec.title_en]).slice(0, 4);
    const count = subs.length;
    const gap = 36;
    const bw = Math.min(180, Math.floor((740 - gap * (count - 1)) / count));
    const totalW = count * bw + (count - 1) * gap;
    const startX = Math.floor((780 - totalW) / 2);

    let nodes = "";
    subs.forEach((label, idx) => {
      const x = startX + idx * (bw + gap);
      nodes += box(x, 48, bw, 72, label, `Step ${idx + 1}`, idx % 2 === 1);
      if (idx < count - 1) {
        nodes += arrow(x + bw, 84, x + bw + gap, 84, "");
      }
    });

    return svgFrame(
      nodes,
      780,
      160,
      isUr
        ? `${sec.title_ur} ka step-by-step concept flow.`
        : `Step-by-step conceptual flow for ${sec.title_en}.`
    );
  }

  function svgFrame(inner, w, h, caption) {
    return `<div class="diagram-frame">
      <svg class="diagram-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(caption)}">
        ${defs()}
        ${inner}
      </svg>
      <div class="diagram-caption">${esc(caption)}</div>
    </div>`;
  }

  return { renderForSection };
})();
