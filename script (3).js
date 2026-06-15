<!DOCTYPE html>
<html lang="en">

  <head>
    <meta charset="UTF-8">
    <title>MMC ORBAT</title>
    <link rel="stylesheet" href="./style.css">

  </head>
    
  <body>
  <html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MMC | Tactical ORBAT</title>
  <link rel="stylesheet" href="style.css">
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&family=Roboto+Mono:wght@400;700&family=Caveat:wght@600&display=swap" rel="stylesheet">
</head>

<body>
  <header>
    <div class="top-bar">
      <div class="logo-section">
        <img src="https://i.postimg.cc/HkNycgXJ/mmc-logo.png" alt="MMC Logo" class="logo">
        <div class="branding">
          <h1>MARAUDER MERCENARY CORP</h1>
          <div class="stats-row">
            <p>OFFICIAL ORBAT</p>
            <span id="force-strength">TOTAL OPERATORS: 0</span>
          </div>
        </div>
      </div>
      <div class="auth-section">
        <button id="logistics-btn" class="hidden" onclick="toggleLogistics()">LOGISTICS REPORT</button>
        <span id="auth-status">READ-ONLY MODE</span>
        <button id="login-btn" onclick="openLoginModal()">COMMAND LOGIN</button>
      </div>
    </div>
    <nav id="platoon-tabs"></nav>
    <div class="orbat-guidelines">
      <p><strong>SNCO GUIDELINES:</strong> SENIOR NON-COMMISSIONED OFFICERS RANK START AT 1ST SERGEANT AND END AT 1ST LIEUTENANT. ANYONE IS ABLE TO APPLY FOR SNCO AT SERGEANT AND ABOVE. IF ANYTHING IN ORBAT DOES NOT LINE UP WITH DISCORD, PLEASE DM A CO.</p>
      <p><strong>CO GUIDELINES:</strong> COMMISSIONED OFFICERS RANK STARTING AT CAPTAIN AND ENDING AT MAJOR GENERAL. NCO'S ARE ABLE TO APPLY TO BE A CO AT 2ND LIEUTENANT AND ABOVE.</p>
    </div>
  </header>

  <main id="main-content">
    <div id="platoon-header-area"></div>
    <div id="platoon-controls"></div>
    <div id="orbat-display"></div>
  </main>

  <div id="logistics-panel" class="logistics-panel">
    <button class="close-logistics" onclick="toggleLogistics()">×</button>
    <div class="logistics-header">
      <h2>CLASSIFIED LOGISTICS REPORT</h2>
      <p id="logistics-date">MARAUDER COMMAND</p>
    </div>
    <div class="logistics-content">
      <div class="logistics-item"><span>Most Events Hosted By:</span> <strong id="log-most-hosted">N/A</strong></div>
      <div class="logistics-item"><span>Total Events Hosted:</span> <strong id="log-total-events">0</strong></div>
      <div class="logistics-item"><span>Total Operators Joined:</span> <strong id="log-joined">0</strong></div>
      <div class="logistics-item"><span>Total Operators Left:</span> <strong id="log-left">0</strong></div>
      <div class="logistics-item"><span>Total Promoted:</span> <strong id="log-promoted">0</strong></div>
      <div class="logistics-item"><span>Main Rank Promoted To:</span> <strong id="log-main-rank">N/A</strong></div>
      <div class="logistics-item"><span>NCO Promotions:</span> <strong id="log-nco-promoted">0</strong></div>
    </div>
    <button class="btn-reset-logistics" onclick="initiateReset()">AUTHORIZE REPORT RESET</button>
  </div>

  <div id="login-modal" class="modal-overlay hidden">
    <div class="modal-content login-box">
      <img src="https://i.postimg.cc/HkNycgXJ/mmc-logo.png" alt="MMC Logo" class="modal-logo">
      <h2>COMMAND AUTHENTICATION</h2>
      <input type="text" id="command-user" class="auth-input" placeholder="Authorized Username" style="margin-bottom: 15px;">
      <input type="password" id="command-pass" class="auth-input" placeholder="Enter Access Key">
      <div class="modal-footer">
        <button class="btn-save" onclick="verifyLogin()">AUTHORIZE</button>
        <button class="btn-cancel" onclick="closeLoginModal()">CANCEL</button>
      </div>
    </div>
  </div>

  <div id="reset-modal" class="modal-overlay hidden">
    <div class="modal-content login-box" style="width: 450px;">
      <h2 style="color: #ff4444;">RESET LOGISTICS REPORT</h2>
      <p id="early-reset-warning" style="color: #ffaa00; font-weight: bold; margin-bottom: 15px; font-size: 0.9rem; border: 1px dashed #ffaa00; padding: 10px; background: rgba(255,170,0,0.1);" class="hidden">⚠️ WARNING: IT IS NOT THE END OF THE MONTH. EARLY RESET DETECTED.</p>
      <p style="color: #ccc; margin-bottom: 20px; font-size: 0.95rem;">To authorize the permanent wipe of this month's logistics, a Command Officer must provide a digital signature below.</p>
      <input type="text" id="reset-signature-input" placeholder="Type Username to Sign..." style="font-family: 'Caveat', cursive; font-size: 1.8rem; text-align: center; color: var(--gold); background: #000; border: 1px solid var(--gold); padding: 10px; width: 100%; box-sizing: border-box;">
      <div id="signed-display" class="hidden signature-text"></div>
      <div class="modal-footer">
        <button class="btn-save" id="btn-confirm-reset" style="background: #7a2b2b; color: white;" onclick="confirmReset()">SIGN & PURGE</button>
        <button class="btn-cancel" onclick="closeResetModal()">CANCEL</button>
      </div>
    </div>
  </div>

  <div id="view-modal" class="modal-overlay hidden">
    <div class="modal-content" style="width: 400px; position: relative;">
      <button class="close-view" onclick="document.getElementById('view-modal').classList.add('hidden')">×</button>
      <div class="view-header">
        <div class="view-rank" id="view-rank">[PVT]</div>
        <h2 class="view-nick" id="view-nick">Nickname</h2>
      </div>
      <div class="view-body">
        <div class="view-row"><span>Callsign:</span> <strong id="view-cs">...</strong></div>
        <div class="view-row"><span>Status:</span> <strong id="view-status">...</strong></div>
        <div class="view-row"><span>Roblox Username:</span> <strong id="view-roblox" style="color: #00ffaa;">...</strong></div>
        <div class="view-row"><span>Discord Username:</span> <strong id="view-discord" style="color: #7289da;">...</strong></div>
        <div class="view-row" id="view-events-row"><span>Events Hosted:</span> <strong id="view-events">...</strong></div>
      </div>
    </div>
  </div>

  <div id="add-squad-modal" class="modal-overlay hidden">
    <div class="modal-content login-box">
      <h2 style="color: var(--gold);">DEPLOY NEW SQUAD</h2>
      <input type="text" id="new-squad-name" placeholder="Squad Designation (e.g. 1st Squad)" style="width: 100%; padding: 12px; background: #000; border: 1px solid #444; color: white; font-family: 'Roboto Mono'; margin-bottom: 25px; box-sizing: border-box;">
      <div class="modal-footer">
        <button class="btn-save" onclick="confirmAddSquad()">DEPLOY</button>
        <button class="btn-cancel" onclick="closeAddSquadModal()">CANCEL</button>
      </div>
    </div>
  </div>

  <div id="edit-squad-modal" class="modal-overlay hidden">
    <div class="modal-content login-box">
      <h2 style="color: var(--gold);">EDIT SQUAD</h2>
      <div class="input-group" style="text-align: left;">
        <label>Squad Designation</label>
        <input type="text" id="edit-squad-name" style="width: 100%; padding: 12px; background: #000; border: 1px solid #444; color: white; font-family: 'Roboto Mono'; box-sizing: border-box;">
      </div>
      <div class="input-group" style="text-align: left; margin-top: 15px;">
        <label>Operational Status</label>
        <select id="edit-squad-status" style="width: 100%; padding: 12px; background: #000; border: 1px solid #444; color: white; font-family: 'Roboto Mono';">
          <option value="Active">ACTIVE</option>
          <option value="Inactive">INACTIVE</option>
        </select>
      </div>
      <div class="modal-footer">
        <button class="btn-save" onclick="saveSquad()">SAVE</button>
        <button class="btn-cancel" onclick="closeEditSquadModal()">CANCEL</button>
      </div>
    </div>
  </div>

  <div id="delete-modal" class="modal-overlay hidden">
    <div class="modal-content login-box">
      <h2 style="color: #ff4444;">CONFIRM REMOVAL</h2>
      <p style="color: #ccc; margin-bottom: 25px; line-height: 1.5;">Are you sure you want to remove this operator from the ORBAT? This action is permanent.</p>
      <div class="modal-footer">
        <button class="btn-save" style="background: #7a2b2b; color: white;" onclick="confirmRemove()">REMOVE</button>
        <button class="btn-cancel" onclick="cancelRemove()">CANCEL</button>
      </div>
    </div>
  </div>

  <div id="edit-modal" class="modal-overlay hidden">
    <div class="modal-content">
      <div class="modal-header">
        <h2>EDIT OPERATOR</h2>
      </div>
      <div class="modal-body">

        <div class="row">
          <div class="input-group" style="flex: 1;">
            <label style="color: #00ffaa;">Roblox Username / ID</label>
            <input type="text" id="edit-roblox" placeholder="Enter Roblox ID">
          </div>
          <div class="input-group" style="flex: 1;">
            <label style="color: #7289da;">Discord Username / ID</label>
            <input type="text" id="edit-discord" placeholder="Enter Discord ID">
          </div>
        </div>

        <div class="input-group">
          <label>Callsign & Nickname</label>
          <div class="row">
            <input type="text" id="edit-cs" placeholder="Callsign">
            <input type="text" id="edit-nick" placeholder="Nickname">
          </div>
        </div>
        <div class="input-group">
          <label>Rank & Promotion Points</label>
          <div class="row">
            <select id="edit-rank" onchange="checkPromotion()"></select>
            <input type="number" id="edit-pts" placeholder="Points" oninput="checkPromotion()">
          </div>
          <div id="promotion-signal" class="hidden" style="color: var(--accent); margin-top: 8px; font-family: 'Roboto Mono'; font-size: 0.85rem; font-weight: bold; background: rgba(0,255,170,0.1); padding: 5px 10px; border-left: 3px solid var(--accent);"></div>
        </div>

        <div class="input-group hidden" id="edit-events-group">
          <label style="color: var(--gold);">Log Hosted Events</label>
          <input type="number" id="edit-events" placeholder="0" min="0" style="width: 100%; border: 1px solid var(--gold);">
        </div>

        <div class="input-group">
          <label>Operational Status</label>
          <select id="edit-status" style="width: 100%; padding: 10px; background: #000; border: 1px solid #444; color: white; font-family: 'Roboto Mono';">
            <option value="Active">ACTIVE</option>
            <option value="Inactive">INACTIVE</option>
            <option value="LOA">LOA</option>
            <option value="MIA">MIA</option>
            <option value="AWOL">AWOL</option>
          </select>
        </div>
        <div class="input-group">
          <label>Assignment (Platoon & Squad)</label>
          <div class="row">
            <select id="edit-platoon-drop" onchange="updateEditSquadDrop()"></select>
            <select id="edit-squad-drop"></select>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-save" onclick="saveMember()">SAVE CHANGES</button>
        <button class="btn-cancel" onclick="document.getElementById('edit-modal').classList.add('hidden')">CANCEL</button>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>

</html>
    <script  src="./script.js"></script>

  </body>
  
</html>
