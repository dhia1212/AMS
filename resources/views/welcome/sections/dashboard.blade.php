<section id="dashboard" class="section active">
  <div class="grid-kpi">
    <div class="card"><div class="card-inner kpi"><div class="kpi-icon">📦</div><div><h3 id="kpiTotalAssets">0</h3><p>Active Assets</p></div></div></div>
    <div class="card"><div class="card-inner kpi"><div class="kpi-icon">📥</div><div><h3 id="kpiPendingRequests">0</h3><p>Pending Requests</p></div></div></div>
    <div class="card"><div class="card-inner kpi"><div class="kpi-icon">🛠️</div><div><h3 id="kpiOpenTickets">0</h3><p>Open Maintenance</p></div></div></div>
    <div class="card"><div class="card-inner kpi"><div class="kpi-icon">💰</div><div><h3 id="kpiTotalValue">₹ 0</h3><p>Total Asset Value</p></div></div></div>
  </div>

  <div class="layout-2col">
    <div class="card">
      <div class="card-inner">
        <div class="panel-title">
          <div><h3>Asset Value Trend</h3><small>Purchase vs depreciated value by month</small></div>
          <div class="pill">Last 6 months</div>
        </div>
        <div class="chart-box"><canvas id="dashboardTrend"></canvas></div>
      </div>
    </div>

    <div class="subgrid">
      <div class="card stat-box">
        <div class="panel-title" style="margin-bottom:8px"><h3>Warehouse Utilization</h3></div>
        <div class="stat-number">80%</div>
        <div class="stat-caption">Used capacity across branches</div>
        <div class="progress"><span></span></div>
        <div class="scale"><span>0%</span><span>100%</span></div>
      </div>
      <div class="card stat-box">
        <div class="panel-title" style="margin-bottom:8px"><h3>Asset Assignments</h3></div>
        <div class="chart-box sm"><canvas id="accuracyGauge"></canvas></div>
      </div>
    </div>
  </div>
</section>
