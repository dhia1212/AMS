<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login | Enterprise Asset Management</title>
  <link rel="stylesheet" href="{{ asset('css/app.css') }}">
</head>
<body>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-brand">
        <span class="auth-badge">AMS</span>
        <div>
          <p class="auth-brand-name">Enterprise Asset Management</p>
          <p class="auth-brand-subtitle">Secure access for inventory and asset operations.</p>
        </div>
      </div>

      <div class="auth-header">
        <h1>Welcome back</h1>
        <p class="auth-helper">Sign in to continue managing assets, tickets and reports.</p>
      </div>

      @if(session('error'))
        <div class="auth-error">
          {{ session('error') }}
        </div>
      @endif

      <form method="POST" action="{{ url('/login') }}" class="auth-form">
        @csrf

        <div class="auth-field">
          <label for="email">Email</label>
          <input id="email" type="email" name="email" value="{{ old('email') }}" required autofocus autocomplete="email" />
        </div>

        <div class="auth-field">
          <label for="password">Password</label>
          <input id="password" type="password" name="password" required autocomplete="current-password" />
        </div>

        <button type="submit" class="auth-button">Login</button>
      </form>
    </div>
  </div>
</body>
</html>
