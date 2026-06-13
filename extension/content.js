// ==========================================
// 🚀 AI PROMPT ENHANCER EXTENSION
// ==========================================

// ==========================================
// GLOBALS
// ==========================================

let selectedRole = "Backend Developer";
let currentScore = 0;
let lastEnhancedPrompt = "";

// ==========================================
// FIND INPUT BOX
// ==========================================

function findInputBox() {

  return (

    document.querySelector("#prompt-textarea") ||

    document.querySelector("textarea") ||

    document.querySelector('[contenteditable="true"]') ||

    document.querySelector('div[role="textbox"]')

  );
}

// ==========================================
// GET INPUT VALUE
// ==========================================

function getInputValue(editor) {

  if (!editor) return "";

  if (editor.tagName === "TEXTAREA") {
    return editor.value.trim();
  }

  return (
    editor.innerText ||
    editor.textContent ||
    ""
  ).trim();
}

// ==========================================
// SET INPUT VALUE
// ==========================================

function setInputValue(editor, text) {

  if (!editor) return;

  if (editor.tagName === "TEXTAREA") {

    editor.value = text;

    editor.dispatchEvent(
      new Event("input", { bubbles: true })
    );

    return;
  }

  editor.innerText = text;

  editor.dispatchEvent(
    new Event("input", { bubbles: true })
  );
}

// ==========================================
// UPDATE SCORE UI
// ==========================================

function updateScoreUI(score) {

  const meter =
    document.getElementById("score-meter");

  const scoreText =
    document.getElementById("score-text");

  const quality =
    document.getElementById("quality-label");

  if (!meter || !scoreText || !quality) return;

  meter.style.width = `${score}%`;

  scoreText.innerText = `Score: ${score}%`;

  if (score >= 90) {

    meter.style.background = "#22c55e";

    quality.innerText = "Excellent Prompt";

    quality.style.color = "#22c55e";

  }
  else if (score >= 75) {

    meter.style.background = "#eab308";

    quality.innerText = "Good Prompt";

    quality.style.color = "#eab308";

  }
  else {

    meter.style.background = "#ef4444";

    quality.innerText = "Weak Prompt";

    quality.style.color = "#ef4444";

  }
}

// ==========================================
// CREATE UI
// ==========================================

function createUI() {

  if (document.getElementById("ai-enhancer-ui")) return;

  // ==========================================
  // CONTAINER
  // ==========================================

  const container = document.createElement("div");

  container.id = "ai-enhancer-ui";

  container.style.position = "fixed";
  container.style.top = "20px";
  container.style.right = "20px";
  container.style.zIndex = "999999999";
  container.style.background = "#111827";
  container.style.padding = "14px";
  container.style.borderRadius = "14px";
  container.style.boxShadow = "0 4px 20px rgba(0,0,0,0.5)";
  container.style.width = "270px";
  container.style.fontFamily = "Arial";
  container.style.userSelect = "none";

  // ==========================================
  // DRAGGING
  // ==========================================

  let isDragging = false;
  let isLocked = false;

  let offsetX = 0;
  let offsetY = 0;

  // ==========================================
  // HEADER
  // ==========================================

  const header = document.createElement("div");

  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";
  header.style.marginBottom = "12px";
  header.style.cursor = "move";

  // ==========================================
  // TITLE
  // ==========================================

  const title = document.createElement("div");

  title.innerText = "AI Prompt Enhancer";

  title.style.color = "white";
  title.style.fontWeight = "bold";
  title.style.fontSize = "15px";

  // ==========================================
  // LOCK BUTTON
  // ==========================================

  const lockBtn = document.createElement("button");

  lockBtn.innerText = "🔓";

  lockBtn.style.background = "#374151";
  lockBtn.style.border = "none";
  lockBtn.style.color = "white";
  lockBtn.style.padding = "6px 10px";
  lockBtn.style.borderRadius = "8px";
  lockBtn.style.cursor = "pointer";

  lockBtn.addEventListener("click", () => {

    isLocked = !isLocked;

    if (isLocked) {

      lockBtn.innerText = "🔒";

      header.style.cursor = "default";

    }
    else {

      lockBtn.innerText = "🔓";

      header.style.cursor = "move";

    }

  });

  header.appendChild(title);
  header.appendChild(lockBtn);

  // ==========================================
  // ROLE SELECT
  // ==========================================

  const select = document.createElement("select");

  select.style.width = "100%";
  select.style.padding = "10px";
  select.style.borderRadius = "8px";
  select.style.marginBottom = "12px";
  select.style.background = "#1f2937";
  select.style.color = "white";
  select.style.border = "1px solid #374151";

  const roles = [

    "Frontend Developer",
    "Backend Developer",
    "QA Engineer",
    "DevOps Engineer",
    "Finance Analyst",
    "AI Engineer",
    "Cloud Engineer"

  ];

  roles.forEach(role => {

    const option = document.createElement("option");

    option.value = role;
    option.innerText = role;

    select.appendChild(option);

  });

  select.value = selectedRole;

  select.addEventListener("change", (e) => {

    selectedRole = e.target.value;

  });

  // ==========================================
  // SCORE TEXT
  // ==========================================

  const scoreText = document.createElement("div");

  scoreText.id = "score-text";

  scoreText.innerText = "Score: 0%";

  scoreText.style.color = "white";
  scoreText.style.fontWeight = "bold";
  scoreText.style.marginBottom = "8px";

  // ==========================================
  // METER BG
  // ==========================================

  const meterBg = document.createElement("div");

  meterBg.style.width = "100%";
  meterBg.style.height = "12px";
  meterBg.style.background = "#374151";
  meterBg.style.borderRadius = "10px";
  meterBg.style.overflow = "hidden";

  // ==========================================
  // METER
  // ==========================================

  const meter = document.createElement("div");

  meter.id = "score-meter";

  meter.style.width = "0%";
  meter.style.height = "100%";
  meter.style.background = "#ef4444";
  meter.style.transition = "0.4s";

  meterBg.appendChild(meter);

  // ==========================================
  // QUALITY
  // ==========================================

  const quality = document.createElement("div");

  quality.id = "quality-label";

  quality.innerText = "Weak Prompt";

  quality.style.color = "#ef4444";
  quality.style.marginTop = "8px";
  quality.style.fontSize = "13px";

  // ==========================================
  // BUTTON
  // ==========================================

  const btn = document.createElement("button");

  btn.innerText = "✨ Enhance Prompt";

  btn.style.width = "100%";
  btn.style.marginTop = "14px";
  btn.style.padding = "12px";
  btn.style.background = "#7c3aed";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.borderRadius = "10px";
  btn.style.cursor = "pointer";
  btn.style.fontWeight = "bold";

  // ==========================================
  // BUTTON CLICK
  // ==========================================

  btn.addEventListener("click", async () => {

    const editor = findInputBox();

    if (!editor) {

      alert("Input box not found");

      return;
    }

    let promptText = getInputValue(editor);

    if (!promptText) {

      alert("Enter prompt first");

      return;
    }

    if (lastEnhancedPrompt) {
      promptText = lastEnhancedPrompt;
    }

    btn.innerText = "⚡ Enhancing...";
    btn.disabled = true;

    try {

      const response = await fetch(
        "https://ai-prompt-enhancer-ea9r.onrender.com/enhance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            role: selectedRole,
            prompt: promptText,
            score: currentScore
          })
        }
      );

      const data = await response.json();

      console.log("AI RESPONSE:", data);

      if (data.error) {

        alert(data.error);

        btn.innerText = "✨ Enhance Prompt";
        btn.disabled = false;

        return;
      }

      currentScore = data.score;

      updateScoreUI(currentScore);

      lastEnhancedPrompt = data.enhanced_prompt;

      setInputValue(editor, "");

      let i = 0;

      const text = data.enhanced_prompt;

      const typing = setInterval(() => {

        setInputValue(
          editor,
          text.substring(0, i + 1)
        );

        i++;

        if (i >= text.length) {

          clearInterval(typing);

        }

      }, 10);

    }
    catch (err) {

      console.error(err);

      alert("Backend connection failed");

    }

    btn.innerText = "✨ Enhance Prompt";
    btn.disabled = false;

  });

  // ==========================================
  // DRAG START
  // ==========================================

  header.addEventListener("mousedown", (e) => {

    if (isLocked) return;

    isDragging = true;

    offsetX =
      e.clientX - container.getBoundingClientRect().left;

    offsetY =
      e.clientY - container.getBoundingClientRect().top;

  });

  // ==========================================
  // DRAG MOVE
  // ==========================================

  document.addEventListener("mousemove", (e) => {

    if (!isDragging || isLocked) return;

    container.style.left =
      `${e.clientX - offsetX}px`;

    container.style.top =
      `${e.clientY - offsetY}px`;

    container.style.right = "auto";

  });

  // ==========================================
  // DRAG END
  // ==========================================

  document.addEventListener("mouseup", () => {

    isDragging = false;

  });

  // ==========================================
  // APPEND
  // ==========================================

  container.appendChild(header);
  container.appendChild(select);
  container.appendChild(scoreText);
  container.appendChild(meterBg);
  container.appendChild(quality);
  container.appendChild(btn);

  document.body.appendChild(container);
}

// ==========================================
// INIT
// ==========================================

function initializeExtension() {

  createUI();

  setInterval(() => {

    createUI();

  }, 2000);
}

// ==========================================
// START
// ==========================================

initializeExtension();