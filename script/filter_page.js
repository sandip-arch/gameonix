const listContainer = document.getElementById("list-container");
const buttons = document.querySelectorAll(".filter-btn");
let matchesData = [];

// 1. Async Function to Fetch Data
async function fetchMatches() {
  try {
    // In a real scenario, this URL would be your PHP endpoint
    const response = await fetch("http://localhost/admin/backend/game.php");
    const result = await response.json();

    // --- MOCKING THE NETWORK DELAY AND RESPONSE FOR DEMO ---
    // This simulates exactly what your PHP script returns
    await new Promise((r) => setTimeout(r, 800));

    const mockResponse = [
      {
        match_id: "M-8F3A2",
        match_title: "Cyber Skirmish 2077",
        match_description: "High stakes solo tournament.",
        game_name: "Free Fire",
        map_name: "Bermuda",
        match_date: "2025-11-24 18:00:00",
        team_format: "Solo",
        perspective: "TPP",
        total_spots: 48,
        prize_type: "per_kill",
        kill_prize: 15.0,
        rank_prizes: null, // JSON string or null
        status: "pending",
        username: "host_alex@example.com",
        room_id: null,
        room_pass: null,
      },
      {
        match_id: "M-9C4B1",
        match_title: "Erangel Elite Squad",
        match_description: "Squad based tactical warfare.",
        game_name: "BGMI",
        map_name: "Erangel",
        match_date: "2025-12-01 20:00:00",
        team_format: "Squad",
        perspective: "FPP",
        total_spots: 100,
        prize_type: "by_rank",
        kill_prize: 0,
        rank_prizes: JSON.stringify(["500", "300", "100"]),
        status: "accepted",
        username: "pro_admin@gaming.org",
        room_id: "998877",
        room_pass: "12345",
      },
      {
        match_id: "M-X2211",
        match_title: "Midnight Valorant",
        match_description: "5v5 Competitive.",
        game_name: "Valorant",
        map_name: "Ascent",
        match_date: "2025-11-30 22:00:00",
        team_format: "Penta",
        perspective: "FPP",
        total_spots: 10,
        prize_type: "by_rank",
        kill_prize: 0,
        rank_prizes: JSON.stringify(["1000"]),
        status: "rejected",
        username: "toxic_player@test.com",
        room_id: null,
        room_pass: null,
      },
    ];

    // End Mock

    matchesData = result.data; // or result.data
    renderData(matchesData);
  } catch (error) {
    console.error("Fetch Error:", error);
    listContainer.innerHTML = `
                    <div class="col-12 text-center text-danger py-5">
                        <i class="fas fa-exclamation-triangle fa-2x mb-3"></i>
                        <p>System Failure: Unable to retrieve match protocols.</p>
                    </div>`;
  }
}

// 2. Render Function (Updated for new Schema)
function renderData(data) {
  listContainer.innerHTML = "";

  if (data.length === 0) {
    listContainer.innerHTML =
      "<div class='col-12 text-center text-muted'>No active operations found in this sector.</div>";
    return;
  }

  let htmlContent = "";

  data.forEach((match) => {
    // Formatting Date
    const dateObj = new Date(match.match_date);
    const dateStr =
      dateObj.toLocaleDateString() +
      " " +
      dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // Logic for Prize Display
    let prizeDisplay = "$0";
    let prizeLabel = "Prize";

    if (match.prize_type === "per_kill") {
      prizeLabel = "Per Kill";
      prizeDisplay = `$${match.kill_prize}`;
    } else if (match.prize_type === "by_rank" && match.rank_prizes) {
      try {
        const prizes = JSON.parse(match.rank_prizes);
        // Sum up prizes for display or show 1st place
        const total = prizes.reduce((a, b) => parseFloat(a) + parseFloat(b), 0);
        prizeLabel = "Pool";
        prizeDisplay = `$${total}`;
      } catch (e) {
        prizeDisplay = "TBD";
      }
    }

    // Game Acronym
    let acronym = match.game_name.substring(0, 2).toUpperCase();
    if (match.game_name.includes("Free Fire")) acronym = "FF";
    if (match.game_name.includes("BGMI")) acronym = "BGMI";
    if (match.game_name.includes("Valorant")) acronym = "VAL";

    const card = `
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="game-card">
                        
                        <!-- Header -->
                        <div class="card-body-custom pb-0">
                            <div class="card-header-custom">
                                <div class="d-flex align-items-center">
                                    <span class="mid-badge">${
                                      match.match_id
                                    }</span>
                                    <span class="status-pill ms-2 status-${
                                      match.status
                                    }">${match.status}</span>
                                    <!-- Logic for 'Free' tag could go here -->
                                </div>
                                <i class="fas fa-ellipsis-v text-muted" style="cursor: pointer;"></i>
                            </div>

                            <h2 class="tournament-title" title="${
                              match.match_title
                            }">${match.match_title}</h2>
                            
                            <div class="user-info">
                                <span>OP:</span>
                                <a href="#" class="user-email">${
                                  match.username || "Unknown"
                                }</a>
                            </div>

                            <!-- Game Banner -->
                            <div class="game-banner">
                                <div class="game-icon">${acronym}</div>
                                <span class="fw-bold" style="color:white;">${
                                  match.game_name
                                }</span>
                            </div>

                            <!-- Stats Grid -->
                            <div class="stats-grid">
                                <div>
                                    <div class="stat-label">Start Time</div>
                                    <div class="stat-value" style="font-size: 0.8rem;">
                                        ${dateStr}
                                    </div>
                                </div>
                                <div>
                                    <div class="stat-label">${prizeLabel}</div>
                                    <div class="stat-value" style="color: var(--neon-green);">
                                        ${prizeDisplay}
                                    </div>
                                </div>
                                <div>
                                    <div class="stat-label">Spots</div>
                                    <div class="stat-value">
                                        <i class="fas fa-users" style="font-size:0.7rem; color: var(--neon-cyan);"></i> ${
                                          match.total_spots
                                        }
                                    </div>
                                </div>
                            </div>

                            <!-- Meta Info -->
                            <div class="meta-info mb-3">
                                <div><i class="fas fa-crosshairs"></i> ${
                                  match.perspective
                                } / ${match.team_format}</div>
                                <div><i class="fas fa-map"></i> ${
                                  match.map_name
                                }</div>
                                
                                <div class="meta-right" id="r_id-${
                                  match.match_id
                                }">
                                    room_ID: ${
                                      match.room_id
                                        ? match.room_id
                                        : '<span class="text-muted">--</span>'
                                    }
                                </div>
                                <div class="meta-right" id="pass-${
                                  match.match_id
                                }">
                                    room_PW: ${
                                      match.room_pass
                                        ? match.room_pass
                                        : '<span class="text-muted">--</span>'
                                    }
                                </div>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="action-area">
                            <div class="btn-grid">
                               <button class="btn-custom btn-purple" onclick="openRoomModal('${
                                 match.match_id
                               }')">
                                    <i class="fas fa-key me-1"></i> Room
                                </button>
                                <button class="btn-custom btn-blue"onclick="openEditModal('${
                                 match.match_id
                               }')">
                                    <i class="fas fa-edit me-1"></i> Edit
                                </button>
                            </div>
                            <div class="btn-grid mt-2">
                                <button class="btn-custom btn-red">
                                    <i class="fas fa-ban me-1"></i> Kill
                                </button>
                                <button class="btn-custom btn-green">
                                    <i class="fas fa-play me-1"></i> Start
                                </button>
                            </div>
                        </div>

                        <!-- Approval Footer -->
                        <div class="approval-area">
                            <div class="approval-status">
                                ${
                                  match.status === "pending"
                                    ? '<i class="fas fa-clock"></i> Awaiting Approval'
                                    : ""
                                }
                                ${
                                  match.status === "accepted"
                                    ? '<i class="fas fa-check-circle text-success"></i> Live'
                                    : ""
                                }
                                ${
                                  match.status === "rejected"
                                    ? '<i class="fas fa-times-circle text-danger"></i> Rejected'
                                    : ""
                                }
                            </div>
                            <div class="approval-buttons">
                        <button class="btn-reject" onclick="approve('${
                          match.match_id
                        }', 'rejected')">Reject</button>
                        <button class="btn-approve" onclick="approve('${
                          match.match_id
                        }', 'accepted')">Approve</button>
                            </div>
                        </div>

                    </div>
                </div>`;

    htmlContent += card;
  });

  listContainer.innerHTML = htmlContent;
}

// 3. Filter Logic
function filterData(status) {
  if (status === "all") {
    renderData(matchesData);
  } else {
    const filtered = matchesData.filter((match) => match.status === status);
    renderData(filtered);
  }
}

// 4. Event Listeners
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filterValue = btn.getAttribute("data-filter");
    filterData(filterValue);
  });
});

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  fetchMatches();
});

//modal
function openRoomModal(matchId) {
  activeMatchId = matchId; // Remember the ID
  // Clear old inputs
  document.getElementById("input-room-id").value = "";
  document.getElementById("input-room-pass").value = "";

  // Show the modal (using flex to center it)
  const modal = document.getElementById("roomModal");
  modal.style.display = "flex";
}

// 2. Close the Modal
function closeRoomModal() {
  document.getElementById("roomModal").style.display = "none";
  activeMatchId = null;
}

// 3. Submit and Update the Specific Card AJAX
async function submitRoomDetails() {
  if (!activeMatchId) return;

  // Get values from the popup inputs
  const newRoomId = document.getElementById("input-room-id").value;
  const newPass = document.getElementById("input-room-pass").value;

  // Find the specific HTML elements for THIS match ID
  const roomIdDisplay = document.getElementById(`r_id-${activeMatchId}`);
  const passDisplay = document.getElementById(`pass-${activeMatchId}`);

  // Update the HTML text
  if (roomIdDisplay) roomIdDisplay.innerText = `r_id - ${newRoomId}`;
  if (passDisplay) passDisplay.innerText = `pass - ${newPass}`;

  // Optional: Update your global 'data' array so the change persists if you re-render
  const formData = new FormData();
  formData.append("match_id", activeMatchId);
  formData.append("room_id", newRoomId);
  formData.append("room_pass", newPass);

  // 3. UI Loading State (Optional but good UX)
  const saveBtn = document.querySelector("#roomModal .btn-success");
  const originalText = saveBtn.innerText;
  saveBtn.innerText = "Saving...";
  saveBtn.disabled = true;

  try {
    // 4. Send POST Request
    // MAKE SURE THIS PATH MATCHES YOUR PHP FILE LOCATION
    const response = await fetch("http://localhost/admin/backend/set_roomId.php", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    // 5. Handle Response
    if (result.status === "success") {
      // Update the UI immediately without refreshing
      const roomIdDisplay = document.getElementById(`r_id-${activeMatchId}`);
      const passDisplay = document.getElementById(`pass-${activeMatchId}`);

      if (roomIdDisplay) roomIdDisplay.innerHTML = `ID: ${newRoomId}`;
      if (passDisplay) passDisplay.innerHTML = `PW: ${newPass}`;

      // Close and Notify
      closeRoomModal();
      alert("Success: Room details updated.");
    } else {
      alert("Server Error: " + (result.message || "Unknown error"));
    }
  } catch (error) {
    console.error("Network Error:", error);
    alert("Connection Failed: Could not reach the server.");
  } finally {
    // Restore Button
    saveBtn.innerText = originalText;
    saveBtn.disabled = false;
  }

  // Close the modal
  closeRoomModal();
}

//approved api
async function approve(id, status) {
  if (!confirm(`Are you sure you want to mark this as ${status}?`)) return;

  const formData = new FormData();
  formData.append("match_id", id);
  formData.append("status", status);

  console.log("Sending:", id, status);

  try {
    // Make sure this URL is correct based on your folder structure
    const response = await fetch("http://localhost/admin/backend/approve_api.php", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.status === "success") {
      alert("Success: Match " + status);
      fetchMatches(); // Refresh the list to see changes
    } else {
      alert("Server Error: " + (result.message || "Unknown error"));
    }
  } catch (error) {
    console.error("Network Error:", error);
    alert("Connection Failed: Could not reach the server.");
  }
}

//edit button functionality
// 1. OPEN EDIT MODAL (Fetch & Populate)
async function openEditModal(matchId) {
   const formData = new FormData();
  formData.append("match_id", matchId);
    try {
        // A. Call API to get data
        const response = await fetch(`http://localhost/admin/backend/retrieve_data_edit.php`,
          {
          method:"POST",
          body:formData,
        });
        
 
        const result = await response.json();

        if (result.status !== 'success') {
            alert("Error: " + result.message);
            return;
        }

        const match = result.data[0];
console.log(match);
        // B. Helper to format date for HTML input (YYYY-MM-DDTHH:MM)
        const formattedDate = match.match_date ? match.match_date.replace(" ", "T").substring(0, 16) : "";

        // C. Generate Form HTML (Using your structure)
      let edit_form = `
    <div class="gaming-card">
        <button type="button" onclick="document.getElementById('editModal').style.display='none'" 
                style="position: absolute; right: 20px; top: 20px; background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; z-index: 10;">
            &times;
        </button>

        <h2 class="form-header">Edit Match</h2>

        <form id="editMatchForm">
            <input type="hidden" name="match_id" value="${match.match_id}">

            <div class="section-title"><i class="fas fa-gamepad"></i> 01 // Game Config</div>

            <div class="mb-4">
                <label class="form-label">Select Title</label>
                <select class="form-select form-select-lg" name="game_name" required>
                    <option value="Free Fire" ${match.game_name === 'Free Fire' ? 'selected' : ''}>Free Fire</option>
                    <option value="BGMI" ${match.game_name === 'BGMI' ? 'selected' : ''}>BGMI</option>
                    <option value="Valorant" ${match.game_name === 'Valorant' ? 'selected' : ''}>Valorant</option>
                    <option value="Fortnite" ${match.game_name === 'Fortnite' ? 'selected' : ''}>Fortnite</option>
                    <option value="COD Mobile" ${match.game_name === 'COD Mobile' ? 'selected' : ''}>COD Mobile</option>
                </select>
            </div>
            
            <div class="row g-3">
                <div class="col-md-12">
                    <label class="form-label">Match Identifier</label>
                    <input type="text" class="form-control" name="match_title" value="${match.game_name}" required />
                </div>
                <div class="col-md-12">
                    <label class="form-label">Directives / Rules</label>
                    <textarea class="form-control" name="match_description" rows="4">${match.match_description}</textarea>
                </div>
            </div>

            <div class="mt-3">
                <label class="form-label">Date & Time</label>
                <input type="datetime-local" class="form-control" name="match_date" value="${formattedDate}" required style="color-scheme: dark" />
            </div>

            <div class="section-title"><i class="fas fa-cogs"></i> 02 // Parameters</div>

            <div class="mb-4">
                <label class="form-label d-block">Squad Composition</label>
                <div class="row g-2">
                    <div class="col-3">
                        <input type="radio" class="btn-check" name="teamFormat" id="ef_solo" value="Solo" ${match.team_format === 'Solo' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_solo">SOLO</label>
                    </div>
                    <div class="col-3">
                        <input type="radio" class="btn-check" name="teamFormat" id="ef_duo" value="Duo" ${match.team_format === 'Duo' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_duo">DUO</label>
                    </div>
                    <div class="col-3">
                        <input type="radio" class="btn-check" name="teamFormat" id="ef_squad" value="Squad" ${match.team_format === 'Squad' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_squad">SQUAD</label>
                    </div>
                    <div class="col-3">
                        <input type="radio" class="btn-check" name="teamFormat" id="ef_penta" value="Penta" ${match.team_format === 'Penta' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_penta">PENTA</label>
                    </div>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Map Sector</label>
                    <input type="text" class="form-control" name="map_name" value="${match.map_name}" required />
                </div>
                <div class="col-md-6">
                    <label class="form-label">Slot Capacity</label>
                    <input type="number" class="form-control" name="total_spots" value="${match.total_spots}" required />
                </div>
            </div>

            <div class="section-title"><i class="fas fa-globe"></i> 03 // Visibility</div>
            
            <div class="mb-4">
                <label class="form-label d-block">Access Level</label>
                <div class="row g-2">
                    <div class="col-6">
                        <input type="radio" class="btn-check" name="access_level" id="ef_all" value="all_users" ${match.access_level === 'all_users' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_all"><i class="fas fa-unlock"></i> ALL USERS</label>
                    </div>
                    <div class="col-6">
                        <input type="radio" class="btn-check" name="access_level" id="ef_prem" value="premium_only" ${match.access_level === 'premium_only' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_prem" style="color: #ffd700"><i class="fas fa-star"></i> PREMIUM</label>
                    </div>
                </div>
            </div>

            <div class="section-title"><i class="fas fa-trophy"></i> 04 // Loot Distribution</div>

            <div class="mb-4">
                <label class="form-label">Protocol</label>
                <div class="row g-2">
                    <div class="col-6">
                        <input type="radio" class="btn-check toggle-prize" name="prizeType" id="ef_perkill" value="per_kill" ${match.prize_type === 'per_kill' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_perkill">PER KILL</label>
                    </div>
                    <div class="col-6">
                        <input type="radio" class="btn-check toggle-prize" name="prizeType" id="ef_rank" value="by_rank" ${match.prize_type === 'by_rank' ? 'checked' : ''}>
                        <label class="btn-gaming-radio" for="ef_rank">BY RANK</label>
                    </div>
                </div>
            </div>

            <div id="ef_perKillSection" class="p-3 mb-3 ${match.prize_type === 'per_kill' ? '' : 'd-none'}" style="background: rgba(255,255,255,0.05); border: 1px dashed #8b9bb4;">
                <label class="form-label">Bounty Per Kill</label>
                <div class="input-group">
                    <span class="input-group-text">$</span>
                    <input type="number" class="form-control" name="kill_prize" value="${match.kill_prize}">
                </div>
            </div>

            <div id="ef_byRankSection" class="mb-3 ${match.prize_type === 'by_rank' ? '' : 'd-none'}">
                <label class="form-label text-warning">Rank 1 Prize</label>
                <div class="input-group">
                    <span class="input-group-text">$</span>
                    <input type="number" class="form-control" name="rank_prize[]" value="${match.rank_prizes ? JSON.parse(match.rank_prizes)[0] : ''}">
                </div>
            </div>

            <div class="d-grid gap-2 mt-5">
                <button type="button" class="btn btn-create btn-lg" onclick="submitEditMatch()">
                    <i class="fas fa-save me-2"></i> SAVE CHANGES
                </button>
                <button type="button" class="btn btn-outline-light" onclick="document.getElementById('editModal').style.display='none'">CANCEL</button>
            </div>
        </form>
    </div>
`;

        // D. Inject into Modal Container
        const modalContainer = document.getElementById('editModalContent'); // Ensure you have this div in your HTML
        modalContainer.innerHTML = edit_form;
        
        // E. Re-attach Event Listeners for Dynamic Elements (Toggle Prize)
        document.querySelectorAll('.toggle-prize').forEach(radio => {
            radio.addEventListener('change', function() {
                if(this.value === 'per_kill') {
                    document.getElementById('ef_perKillSection').classList.remove('d-none');
                    document.getElementById('ef_byRankSection').classList.add('d-none');
                } else {
                    document.getElementById('ef_perKillSection').classList.add('d-none');
                    document.getElementById('ef_byRankSection').classList.remove('d-none');
                }
            });
        });

        // F. Show Modal
     document.getElementById('editModal').style.display = 'flex';

    } catch (error) {
        console.error("Edit Fetch Error:", error);
        alert("Failed to load match details.");
    }
}

// 2. SUBMIT EDIT FORM
async function submitEditMatch() {
    const formElement = document.getElementById('editMatchForm');
    const formData = new FormData(formElement);

    // UX: Button Loading State
    const btn = formElement.querySelector('button[type="button"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = "SAVING...";
    btn.disabled = true;

    try {
        const response = await fetch('http://localhost/admin/edit_match.php', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.status === 'success') {
            alert("Match updated successfully!");
            document.getElementById('editModal').style.display = 'none';
            // Assuming you have a function to reload the main table
            if (typeof fetchMatches === 'function') fetchMatches(); 
        } else {
            alert("Error: " + result.message);
        }

    } catch (error) {
        console.error("Update Error:", error);
        alert("System Failure: Could not update match.");
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}
