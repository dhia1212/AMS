<!-- MODALS -->

<!-- Register/Edit Asset Modal -->
<div class="modal-backdrop" id="modalBackdrop">
  <div class="modal">
    <div class="modal-header"><h3 id="modalTitle">Register Asset</h3><button class="pill" onclick="closeModal('modalBackdrop')">✕ Close</button></div>
    <div class="modal-body">
      <form id="assetForm">
        <div class="form-grid">
          <div class="field"><label>Asset ID</label><input id="fAssetId" required readonly></div>
          <div class="field"><label>Name</label><input id="fName" required placeholder="e.g. Dell Server R740"></div>
          <div class="field"><label>Category</label><select id="fCategory" required></select></div>
          <div class="field"><label>Location</label><input id="fLocation" required placeholder="Data Center A"></div>
          <div class="field"><label>Purchase Date</label><input id="fPurchaseDate" type="date" required></div>
          <div class="field"><label>Value</label><input id="fValue" type="number" min="0" required placeholder="15000"></div>
          <div class="field"><label>Status</label><select id="fStatus" required><option>Active</option><option>In Repair</option><option>Assigned</option><option>In Stock</option></select></div>
          <div class="field"><label>Assigned To</label><select id="fAssignedTo"><option value="">-- None --</option></select></div>
          <div class="field full"><label>Notes</label><textarea id="fNotes" placeholder="Warranty, specs..."></textarea></div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn secondary" onclick="closeModal('modalBackdrop')">Cancel</button>
          <button type="submit" class="btn" id="saveBtn">Save</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- Asset Request Modal -->
<div class="modal-backdrop" id="requestModal">
  <div class="modal">
    <div class="modal-header"><h3 id="reqModalTitle">Submit Asset Request</h3><button class="pill" onclick="closeModal('requestModal')">✕ Close</button></div>
    <div class="modal-body">
      <form id="requestForm">
        <div class="form-grid">
          <div class="field"><label>Requested By</label><select id="rEmployee" required></select></div>
          <div class="field"><label>Asset Category/Type</label><select id="rCategory" required></select></div>
          <div class="field full"><label>Reason for Request</label><textarea id="rReason" required placeholder="Why is this asset needed?"></textarea></div>
        </div>
        <div class="modal-actions"><button type="submit" class="btn">Submit Request</button></div>
      </form>
    </div>
  </div>
</div>

<!-- Request Approval/Reject Modal -->
<div class="modal-backdrop" id="approveModal">
  <div class="modal">
    <div class="modal-header"><h3>Process Request</h3><button class="pill" onclick="closeModal('approveModal')">✕ Close</button></div>
    <div class="modal-body">
      <form id="approveForm">
        <input type="hidden" id="apReqId">
        <div class="form-grid">
          <div class="field full"><label>Decision</label><select id="apDecision" required><option value="Approved">Approve (Assign Asset)</option><option value="Rejected">Reject</option></select></div>
          <div class="field full"><label>Manager Notes / Rejection Reason</label><textarea id="apReason" required></textarea></div>
        </div>
        <div class="modal-actions"><button type="submit" class="btn">Process</button></div>
      </form>
    </div>
  </div>
</div>

<!-- Maintenance Ticket Modal -->
<div class="modal-backdrop" id="ticketModal">
  <div class="modal">
    <div class="modal-header"><h3 id="ticketModalTitle">Maintenance Ticket</h3><button class="pill" onclick="closeModal('ticketModal')">✕ Close</button></div>
    <div class="modal-body">
      <form id="ticketForm">
        <div class="form-grid">
          <div class="field"><label>Ticket ID</label><input id="tId" readonly></div>
          <div class="field"><label>Asset</label><select id="tAsset" required></select></div>
          <div class="field full"><label>Issue Description</label><input id="tIssue" required></div>
          <div class="field"><label>Priority</label><select id="tPriority"><option>High</option><option>Medium</option><option>Low</option></select></div>
          <div class="field"><label>Assigned Technician</label><select id="tTech" required></select></div>
          <div class="field"><label>Status</label><select id="tStatus" onchange="toggleTicketCloseFields()"><option>Open</option><option>In Progress</option><option>Closed</option></select></div>

          <!-- Close Fields -->
          <div class="field full close-field" style="display:none;"><label>Completion Notes</label><textarea id="tNotes"></textarea></div>
          <div class="field close-field" style="display:none;"><label>Actual Cost (₹)</label><input type="number" id="tCost" value="0"></div>
        </div>
        <div class="modal-actions"><button type="submit" class="btn">Save Ticket</button></div>
      </form>
    </div>
  </div>
</div>

<!-- Dispose Asset Modal -->
<div class="modal-backdrop" id="disposeModal">
  <div class="modal">
    <div class="modal-header"><h3>Dispose Asset</h3><button class="pill" onclick="closeModal('disposeModal')">✕ Close</button></div>
    <div class="modal-body">
      <form id="disposeForm">
        <input type="hidden" id="dAssetId">
        <p class="note" style="margin-bottom:12px">Warning: Disposing an asset will permanently remove it from the active inventory.</p>
        <div class="form-grid">
          <div class="field"><label>Disposal Method</label><select id="dMethod" required><option>Sold</option><option>Recycled</option><option>Destroyed</option><option>Donated</option></select></div>
          <div class="field"><label>Authorized By</label><input id="dAuth" required placeholder="Manager Name"></div>
          <div class="field full"><label>Reason for Disposal</label><textarea id="dReason" required></textarea></div>
        </div>
        <div class="modal-actions"><button type="submit" class="btn danger">Confirm Disposal</button></div>
      </form>
    </div>
  </div>
</div>
