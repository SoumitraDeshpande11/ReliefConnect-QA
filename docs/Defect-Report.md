# Defect Report

All defects were reproduced on the running app (commit `c1cd946`) with the seed data. The app code was not changed.

| ID | Defect | Severity | Priority | Found by | Status |
|---|---|---|---|---|---|
| DEF-01 | Login error message disappears before it can be read | High | High | Selenium TC02 | Open |
| DEF-02 | Anyone can register as an admin through the API | Critical | High | API check | Open |
| DEF-03 | Volunteers can see needs that are not approved yet | High | High | API check | Open |
| DEF-04 | Login and registration are slow under load | High | Medium | JMeter 01, 03 | Open |
| DEF-05 | Registration shows "Registration failed" without the reason | Medium | Medium | Browser check | Open |
| DEF-06 | Unlimited wrong password attempts are allowed | Medium | Medium | API check | Open |
| DEF-07 | A money donation is saved without an amount | Medium | Medium | API check | Open |
| DEF-08 | NGO contact number never appears on the needs page | Low | Medium | Browser check | Open |
| DEF-09 | Map markers are all blue, the legend says they show urgency | Low | Low | Browser check | Open |

---

## DEF-01: Login error message disappears before it can be read

- **Steps:** open `/login`, enter `rajesh@example.com` with a wrong password, click Login.
- **Expected:** "Invalid credentials" stays on the page.
- **Actual:** the page reloads and the form is empty, with no message.
- **Cause:** `frontend/src/services/api.jsx` reloads `/login` on every 401 response, including the one from a failed login.
- **Suggested fix:** skip the reload for `/auth/login`. Tried on a copy of the app: the message stays and TC02 reports no warning.
- **Evidence:** `reports/selenium/screenshots/TC02_2_error_message_missing.png`

## DEF-02: Anyone can register as an admin through the API

- **Steps:** `POST /api/auth/register` with `"role": "admin"`.
- **Expected:** request is rejected. The form only offers Volunteer, NGO and Donor.
- **Actual:** `201 Created`. The new account can open admin-only data such as `GET /api/donations` (200).
- **Cause:** `backend/routes/auth.js` accepts `admin` in the list of valid roles.
- **Suggested fix:** remove `admin` from that list.

## DEF-03: Volunteers can see needs that are not approved yet

- **Steps:** log in as a volunteer, call `GET /api/needs?status=pending`.
- **Expected:** only approved needs.
- **Actual:** the pending need "Clothing and Blankets for Children" is returned.
- **Cause:** in `backend/routes/needs.js` the `status` in the URL replaces the approved-only rule.
- **Suggested fix:** use the `status` filter only for admins.

## DEF-04: Login and registration are slow under load

- **Steps:** run `jmeter-tests/01-login-load.jmx` and `03-registration-spike.jmx`.
- **Expected:** 95% of requests finish within 2 seconds (our target).
- **Actual:** login p95 is 2.8 s with 50 users. Registration p95 is 9.5 s with 200 users. The server handles only about 13 logins per second.
- **Likely cause:** passwords are hashed with `bcryptjs`, which is plain JavaScript and shares one thread with every other request. Pages that do no hashing answer in about 11 ms.
- **Suggested fix:** use the native `bcrypt` package and run more than one server process.

## DEF-05: Registration shows "Registration failed" without the reason

- **Steps:** register with the email `asha@mail`.
- **Expected:** "Valid email is required".
- **Actual:** "Registration failed".
- **Cause:** the API sends `errors: [...]` but the page only reads `message`.
- **Evidence:** `docs/defects/DEF-05.png`

## DEF-06: Unlimited wrong password attempts are allowed

- **Steps:** send 30 wrong passwords in a row for the same account.
- **Expected:** the account or IP is slowed down or blocked.
- **Actual:** all 30 attempts are checked and answered with 401.

## DEF-07: A money donation is saved without an amount

- **Steps:** log in as a donor, `POST /api/donations` with `donationType: "money"` and no `amount`.
- **Expected:** `400 Bad Request`.
- **Actual:** `201 Created`, the donation is saved with no amount.

## DEF-08: NGO contact number never appears on the needs page

- **Steps:** log in as a volunteer and open All Needs.
- **Expected:** each card shows the NGO's contact number. `NeedsPage.jsx` has a line for it.
- **Actual:** no card shows it, because `GET /api/needs` does not send the phone number.

## DEF-09: Map markers are all blue, the legend says they show urgency

- **Steps:** log in and open Relief Map.
- **Expected:** marker colours match the legend (critical, high, medium, low).
- **Actual:** every marker uses the same blue icon. `getMarkerColor` in `MapPage.jsx` is never used.
