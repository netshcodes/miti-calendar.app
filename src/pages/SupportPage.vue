<template>
  <article class="doc">
    <h1>Support</h1>
    <p class="doc-lead">
      Miti is a Nepali calendar for iOS. For help, email
      <a href="mailto:support@miti-calendar.app">support@miti-calendar.app</a>.
      A person reads every message.
    </p>
    <div class="doc-actions">
      <a class="btn btn-dark" href="mailto:support@miti-calendar.app">Email support</a>
    </div>
    <p class="doc-lead">
      To delete an account, open Miti and go to Settings, then Delete Account. You do not have to
      email us to delete it. The
      <RouterLink to="/privacy#choices">privacy choices</RouterLink>
      section says what that deletion removes.
    </p>

    <section class="prose" aria-labelledby="faq-title">
      <h2 id="faq-title">
        Questions
      </h2>

      <details class="faq">
        <summary>
          Calendar sync is not working
          <svg class="plus" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </summary>
        <div class="faq-panel">
          <div>
            <p>
              Miti asks for Apple Calendar access only when you choose to sync an event to your
              device calendar. If you declined the permission, allow it again in Settings &gt;
              Privacy &amp; Security &gt; Calendars. Miti only adds the events you choose; it does
              not import your existing calendar events.
            </p>
            <p>
              If you see "No writable calendar is available", create a calendar in the Calendar app
              first. If another error message appears, include the exact text in your email.
            </p>
          </div>
        </div>
      </details>

      <details class="faq">
        <summary>
          The widget is missing or out of date
          <svg class="plus" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </summary>
        <div class="faq-panel">
          <div>
            <p>
              Long-press an empty area of the Home Screen, tap Edit, then Add Widget, and choose
              Miti. Open the Miti app once after adding it: the widget shows the latest calendar
              snapshot Miti has written, and it refreshes when the app updates that snapshot.
            </p>
            <p>
              If the widget is blank, open the app once, then email us with a screenshot.
            </p>
          </div>
        </div>
      </details>

      <details class="faq">
        <summary>
          Account and settings sync
          <svg class="plus" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </summary>
        <div class="faq-panel">
          <div>
            <p>
              An account is optional. Sign in with Apple to sync your profile name, settings, and
              events across your devices. If you use Hide My Email, Apple may share a private relay
              address instead of your real email. The calendar, converter, and widgets keep working
              without an account.
            </p>
          </div>
        </div>
      </details>

      <details class="faq">
        <summary>
          How do I delete my account?
          <svg class="plus" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </summary>
        <div class="faq-panel">
          <div>
            <p>
              Open Miti, then Settings &gt; Delete Account, and confirm. That deletes the account
              and the personal data we stored for it, including synced events, settings, and
              feedback. You start this in the app. Email us from the address linked to the account
              only if you cannot open Miti.
            </p>
            <p>
              Deleting the app removes local data on that device. It does not delete a synced
              account. See
              <RouterLink to="/privacy#choices">Your privacy choices</RouterLink>.
            </p>
          </div>
        </div>
      </details>

      <details class="faq">
        <summary>
          How do I reach a human?
          <svg class="plus" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </summary>
        <div class="faq-panel">
          <div>
            <p>
              Email
              <a href="mailto:support@miti-calendar.app">support@miti-calendar.app</a>
              and a person will read it. Include as much of the following as you can: your device
              model (for example, iPhone 15), your iOS version (Settings &gt; General &gt; About),
              the Miti version, what you did, what you expected, and what happened instead, plus a
              screenshot or screen recording if possible.
            </p>
          </div>
        </div>
      </details>
    </section>

    <section class="contact-band" aria-labelledby="contact-title">
      <h2 id="contact-title">
        Contact
      </h2>
      <p>
        Support is handled by email. Write to us and we will reply as soon as we can.
      </p>
      <div class="doc-actions">
        <a class="btn btn-dark" href="mailto:support@miti-calendar.app">support@miti-calendar.app</a>
      </div>
    </section>
  </article>
</template>
