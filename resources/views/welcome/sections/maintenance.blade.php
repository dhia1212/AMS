<section id="maintenance" class="section">
  <div class="layout-2col">
    <div class="card">
      <div class="card-inner">
        <div class="panel-title">
          <div><h3>Maintenance Tickets</h3><small>Create, update, and close service tickets with cost tracking.</small></div>
          <button class="btn" onclick="openTicketModal()">+ New Ticket</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Ticket ID</th><th>Asset</th><th>Issue</th><th>Priority</th><th>Technician</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="ticketTableBody"></tbody>
          </table>
        </div>
      </div>
    </div>
    <div>
      <div class="card" style="margin-bottom:14px">
        <div class="card-inner"><div class="panel-title"><h3>Ticket Summary</h3></div><div class="chart-box sm"><canvas id="ticketChart"></canvas></div></div>
      </div>
    </div>
  </div>
</section>
