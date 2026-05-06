<section id="assets" class="section">
  <div class="card">
    <div class="card-inner">
      <div class="panel-title">
        <div><h3>Enterprise Asset List</h3><small>Manage physical and digital assets across all departments</small></div>
        <button class="btn" onclick="openAddModal()">+ Register Asset</button>
      </div>

      <div class="filters" style="margin-bottom:12px">
        <input id="assetSearch" type="text" placeholder="Search assets...">
        <select id="filterCategory"><option value="all">All Categories</option></select>
        <select id="filterStatus">
          <option value="all">All Status</option>
          <option value="Active">Active</option>
          <option value="Assigned">Assigned</option>
          <option value="In Repair">In Repair</option>
          <option value="In Stock">In Stock</option>
        </select>
        <button class="btn secondary" onclick="renderAssets()">Filter</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Asset ID</th><th>Name</th><th>Category</th><th>Location</th><th>Purchase Date</th><th>Value</th><th>Status</th><th>Assigned To</th><th>Actions</th>
            </tr>
          </thead>
          <tbody id="assetTableBody"></tbody>
        </table>
      </div>
    </div>
  </div>
</section>
