document.addEventListener("DOMContentLoaded", () => {
  // --- CONFIG ---
  const apiKey = ""; // API Key handled by environment

  // --- FEATURE 1: Toggle Prize Logic ---
  const radioPerKill = document.getElementById("typePerKill");
  const radioByRank = document.getElementById("typeByRank");
  const perKillSection = document.getElementById("perKillSection");
  const byRankSection = document.getElementById("byRankSection");

  function togglePrizeSection() {
    if (radioPerKill.checked) {
      perKillSection.classList.remove("d-none");
      byRankSection.classList.add("d-none");
    } else {
      perKillSection.classList.add("d-none");
      byRankSection.classList.remove("d-none");
    }
  }

  radioPerKill.addEventListener("change", togglePrizeSection);
  radioByRank.addEventListener("change", togglePrizeSection);
  togglePrizeSection(); // Init

  // --- FEATURE 2: Add Rank Logic ---
  const rankContainer = document.getElementById("rankInputsContainer");
  const addRankBtn = document.getElementById("addRankBtn");
  let currentRankCount = 1;

  addRankBtn.addEventListener("click", () => {
    currentRankCount++;

    const newRankDiv = document.createElement("div");
    newRankDiv.classList.add("rank-item");

    newRankDiv.innerHTML = `
                <div class="d-flex justify-content-between">
                    <label class="form-label">Rank #${currentRankCount} Loot</label>
                    <button type="button" class="btn-close btn-close-white remove-rank" aria-label="Close"></button>
                </div>
                <div class="input-group">
                    <span class="input-group-text">$</span>
                    <input type="number" class="form-control rank-input" placeholder="Enter Amount" name="rank_prize[]">
                </div>
            `;

    rankContainer.appendChild(newRankDiv);

    // Auto scroll to new item
    newRankDiv.scrollIntoView({ behavior: "smooth", block: "center" });

    // Remove logic
    newRankDiv
      .querySelector(".remove-rank")
      .addEventListener("click", function () {
        newRankDiv.remove();
      });
  });

  // --- FEATURE 3: AI Title Generator (Gemini) ---
  const btnGenTitle = document.getElementById("btn-generate-title");
  const inpTitle = document.getElementById("matchTitle");
  const selGame = document.getElementById("gameSelect");

  btnGenTitle.addEventListener("click", async () => {
    const game = selGame.value;
    if (!game) {
      alert("SYSTEM MSG: Please select a Game Protocol first.");
      return;
    }

    const originalText = btnGenTitle.innerHTML;
    btnGenTitle.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> CALCULATING...';
    btnGenTitle.disabled = true;

    try {
      // Gemini API Call
      const prompt = `Generate a short, cool, one-line cyberpunk tournament title for the game "${game}". Just the title, no quotes. Maximum 4 words.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );

      const data = await response.json();

      if (data.candidates && data.candidates[0].content) {
        const generatedTitle = data.candidates[0].content.parts[0].text.trim();
        inpTitle.value = generatedTitle;
      } else {
        console.error("AI Error:", data);
        inpTitle.value = "CYBER_SKIRMISH_2077"; // Fallback
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("AI SYSTEM OFFLINE. CHECK CONSOLE.");
    } finally {
      btnGenTitle.innerHTML = originalText;
      btnGenTitle.disabled = false;
    }
  });

  // --- FEATURE 4: AI Briefing Generator (Gemini) ---
  const btnGenDesc = document.getElementById("btn-generate-desc");
  const txtDesc = document.getElementById("matchDesc");
  const inpMap = document.getElementById("mapName");

  btnGenDesc.addEventListener("click", async () => {
    const game = selGame.value;
    const title = inpTitle.value || "Tournament";
    const map = inpMap.value || "Unknown Sector";

    if (!game) {
      alert("SYSTEM MSG: Please select a Game Protocol first.");
      return;
    }

    const originalText = btnGenDesc.innerHTML;
    btnGenDesc.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> GENERATING...';
    btnGenDesc.disabled = true;

    try {
      // Gemini API Call
      const prompt = `Write a short, high-energy, cyberpunk-style match description for a ${game} tournament named "${title}" on the map "${map}". Then list 3 bullet points for standard competitive rules. Use gaming terminology and emojis.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );

      const data = await response.json();

      if (data.candidates && data.candidates[0].content) {
        const generatedText = data.candidates[0].content.parts[0].text;
        txtDesc.value = generatedText;
      } else {
        txtDesc.value =
          "Welcome to the arena. Rules: 1. No Cheating. 2. Respect Admins. 3. HF & GL.";
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("AI SYSTEM OFFLINE.");
    } finally {
      btnGenDesc.innerHTML = originalText;
      btnGenDesc.disabled = false;
    }
  });

  // --- FEATURE 5: Form Submit ---
  document
    .getElementById("createMatchForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();

      // In a real app, this is where you'd send data to PHP
      const formData = new FormData(e.target);

      // Debug Log (for demo purposes)
      const data = Object.fromEntries(formData.entries());
      console.log("Form Data Submitted:", data);

      try {
        // 2. Send the data to your PHP file using fetch
        const response = await fetch("http://localhost/admin/backend/form_submit.php", {
          method: "POST",
          body: formData, // The browser handles headers automatically for FormData
        });

        // 3. Wait for PHP to respond with JSON
        const result = await response.json();

        // 4. Check the status sent by your PHP
        if (result.status === "success") {
          console.log("Server Response:", result);
          alert(
            "SYSTEM MSG: Match Configuration Uploaded Successfully! ID: " +
              (result.new_match_id || "Unknown")
          );
          e.target.reset(); // Optional: Clear the form
        } else {
          alert("ERROR: " + (result.message || "Unknown Server Error"));
          console.error("Server Error:", result);
        }
      } catch (error) {
        console.error("Network Error:", error);
        alert(
          "SYSTEM FAILURE: Could not connect to the server. (If you are running this locally without PHP, this error is expected)"
        );
      }
    });
});
