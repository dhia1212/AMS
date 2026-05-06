<section id="requests" class="section">
  <div class="card">
    <div class="card-inner">
      <div class="panel-title">
        <div><h3>Asset Requests & Approvals</h3><small>Employees request assets; Managers approve or reject based on availability.</small></div>
        <button class="btn" onclick="openRequestModal()">+ New Request</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Req ID</th><th>Requested By</th><th>Asset Type</th><th>Reason</th><th>Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody id="requestTableBody"></tbody>
        </table>
      </div>
    </div>
  </div>
</section>
