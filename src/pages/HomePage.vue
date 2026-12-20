<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

function formatNepalTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

function shouldPlay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false;
  try {
    if (sessionStorage.getItem("miti-hero")) return false;
    sessionStorage.setItem("miti-hero", "1");
  } catch {
    return true;
  }
  return true;
}

const play = shouldPlay();
const nepalTime = ref(formatNepalTime());
let timer = 0;

onMounted(() => {
  timer = window.setInterval(() => {
    nepalTime.value = formatNepalTime();
  }, 30_000);
});

onUnmounted(() => {
  window.clearInterval(timer);
});
</script>

<template>
  <div>
    <section class="hero" :class="{ play }" aria-labelledby="hero-title">
      <div class="hero-layout">
        <div class="hero-top">
          <h1 id="hero-title" class="rise">Bikram Sambat on your iPhone.</h1>
          <div class="hero-copy rise" style="--d: 80ms">
            <p>
              Miti shows the tithi and Nepal Time on the same month. The
              calendar works offline.
            </p>
            <br />
            <p class="soon">
              <a
                href="https://apps.apple.com/us/app/miti-nepali-calendar/id6849415384"
              >
                Download on the App Store
              </a>
            </p>
            <br />
          </div>
        </div>

        <div id="month" class="stage">
          <div class="phone-stage">
            <div class="phone-wrap pop pop-up" style="--d: 140ms">
              <div class="phone">
                <img
                  src="/screens/home.png"
                  width="1206"
                  height="2622"
                  alt="Miti month screen for Paush 2083, with the Bikram Sambat grid, Gregorian dates underneath, Nepal Time, and the panchang."
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </div>
            <br />
            <p class="hero-note rise" style="--d: 220ms">
              No account required.
              <br />
              Nothing syncs until you sign in.
            </p>

            <div class="card-col-left pop pop-left" style="--d: 240ms">
              <RouterLink
                class="float-card float-card-date"
                :to="{ path: '/', hash: '#dates' }"
              >
                <span class="card-ico" aria-hidden="true">
                  <img src="/icon.png" alt="" width="34" height="34" />
                </span>
                <span class="card-text">
                  <span class="card-kicker">Bikram Sambat</span>
                  <span class="card-title" lang="ne">पौष २०८३</span>
                  <span class="card-sub">Dec 2026 – Jan 2027</span>
                </span>
                <svg
                  class="chev"
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3.5 10.5 8 6 12.5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </RouterLink>
            </div>

            <div class="card-col-right">
              <RouterLink
                class="float-card float-card-status pop pop-right"
                style="--d: 300ms"
                :to="{ path: '/', hash: '#dates' }"
              >
                <span class="card-ico" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="16" height="16">
                    <circle
                      cx="8"
                      cy="8"
                      r="5.25"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M8 5.2V8l2 1.4"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span class="card-text">
                  <span class="card-title">Nepal Time</span>
                  <span class="card-sub">{{ nepalTime }}</span>
                </span>
                <span class="pill">On device</span>
              </RouterLink>

              <RouterLink
                class="float-card float-card-status pop pop-right"
                style="--d: 380ms"
                :to="{ path: '/', hash: '#sync' }"
              >
                <span class="card-ico" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="16" height="16">
                    <rect
                      x="2.5"
                      y="3.5"
                      width="11"
                      height="10"
                      rx="1.6"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M2.5 6.5h11M5.5 2.5v2M10.5 2.5v2"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                </span>
                <span class="card-text">
                  <span class="card-title">Apple Calendar</span>
                  <span class="card-sub">Only the event you send</span>
                </span>
                <span class="pill pill-quiet">Ask first</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="keep" aria-labelledby="keep-title">
      <div class="wrap">
        <h2 id="keep-title">What the month keeps</h2>
        <ul class="facts">
          <li id="dates" class="fact">
            <h3>Two dates in every cell</h3>
            <p>
              The Bikram Sambat day is set large, with the Gregorian day under
              it.
              <span lang="ne">पौष २०८३</span> carries the range Dec 2026 – Jan
              2027. Nepal Time on that screen is Asia/Kathmandu, UTC+5:45.
            </p>
          </li>
          <li id="festivals" class="fact">
            <h3>The tithi on the day</h3>
            <p>
              Panchang sits under the grid. Public holidays and festival dates
              are marked on the month.
            </p>
          </li>
          <li id="widgets" class="fact">
            <h3>Home screen and lock screen</h3>
            <p>
              Widgets read a snapshot Miti writes on the phone. Open the app
              once after you add one, and it shows that snapshot.
            </p>
          </li>
          <li id="sync" class="fact">
            <h3>Apple Calendar, when you send</h3>
            <p>
              Miti asks for calendar access only when you sync an event. It adds
              the event you choose. It does not import the calendars already on
              the phone.
            </p>
          </li>
          <li id="private" class="fact">
            <h3>No account required</h3>
            <p>
              Events, settings, and feedback stay in a local database until you
              sign in. No ads and no tracking. Sign in with Apple only if you
              want another phone to match.
              <RouterLink to="/privacy">Read the privacy policy</RouterLink>.
            </p>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
