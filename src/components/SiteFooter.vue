<template>
  <footer class="footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <p class="word">
          <img src="/icon.png" alt="" width="22" height="22" />
          Miti
        </p>
        <p>Nepali calendar for iOS.</p>
        <p>
          <a href="https://apps.apple.com/us/app/miti-nepali-calendar/id6849415384">
            Download on the App Store
          </a>
        </p>
      </div>

      <div>
        <h2>Product</h2>
        <ul>
          <li>
            <RouterLink :to="{ path: '/', hash: '#dates' }">Dates</RouterLink>
          </li>
          <li>
            <RouterLink :to="{ path: '/', hash: '#festivals' }">Festivals</RouterLink>
          </li>
          <li>
            <RouterLink :to="{ path: '/', hash: '#widgets' }">Widgets</RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h2>Legal</h2>
        <ul>
          <li>
            <RouterLink to="/privacy">Privacy Policy</RouterLink>
          </li>
          <li>
            <RouterLink to="/privacy#choices">Privacy choices</RouterLink>
          </li>
          <li>
            <RouterLink to="/support">Support</RouterLink>
          </li>
          <li>
            <RouterLink to="/terms">Terms of Use</RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h2>Contact</h2>
        <ul>
          <li>
            <a href="mailto:support@miti-calendar.app">support@miti-calendar.app</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="wrap footer-base">
      <span>© 2026 Miti</span>
    </div>
  </footer>
</template>
