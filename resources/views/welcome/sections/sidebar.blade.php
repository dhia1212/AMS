<aside class="sidebar">
  <div class="brand">
    <div class="brand-badge">E</div>
    <div>
      <h1>Enterprise AMS</h1>
      <p>Asset & Inventory Tracking</p>
    </div>
  </div>

  <div class="profile">
    <img class="avatar" src="https://via.placeholder.com/90" alt="User profile">
    <h3>Dhia Al  Mahdi</h3>
    <p>System Administrator</p>
  </div>

  <ul class="nav" id="navList">
    <li class="active" data-page="dashboard">📊 Dashboard</li>
    <li data-page="assets">📦 Assets Inventory</li>
    <li data-page="requests">📥 Asset Requests</li>
    <li data-page="maintenance">🛠️ Maintenance</li>
    <li data-page="depreciation">📉 Depreciation</li>
    <li data-page="disposals">🗑️ Disposals</li>
    <li data-page="users">👥 Users & Roles</li>
    <li data-page="audit">📋 Audit Logs</li>
  </ul>

  <form method="POST" action="{{ route('logout') }}" style="margin-top: auto;">
    @csrf
    <button type="submit" class="logout" style="border: none; background: none; width: 100%; text-align: left;">🚪 Logout</button>
  </form>
</aside>
