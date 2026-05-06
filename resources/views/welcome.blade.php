<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Enterprise Asset & Inventory Management</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <link rel="stylesheet" href="{{ asset('css/app.css') }}">
  <script defer src="{{ asset('js/app.js') }}"></script>
</head>
<body>
<div class="app">
  @includeIf('welcome.sections.sidebar')

  <main class="main">
    @includeIf('welcome.sections.topbar')
    @includeIf('welcome.sections.dashboard')
    @includeIf('welcome.sections.assets')
    @includeIf('welcome.sections.requests')
    @includeIf('welcome.sections.maintenance')
    @includeIf('welcome.sections.depreciation')
    @includeIf('welcome.sections.disposals')
    @includeIf('welcome.sections.users')
    @includeIf('welcome.sections.audit')
  </main>
</div>

@includeIf('welcome.sections.modals')

</body>
</html>
