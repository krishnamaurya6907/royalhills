# Hotel Royal Hills, Vasai — Setup Guide

This project has three connected parts:
1. **Public Website** (`index.html`, `rooms.html`, `pool.html`, `events.html`, `gallery.html`, `contact.html`)
2. **Booking Page** (`booking.html`)
3. **Staff Admin Portal** (`admin.html`)

---

## Step 1: Add Your Hotel Photos
Create a folder named `assets/images/` (if not already present) and place your photos inside it using these filenames:

- `hero-1.jpg` — Palm-fronted hotel exterior (Home slideshow 1 & Gallery)
- `hero-2.jpg` — Outdoor pool with water slides (Home slideshow 2)
- `hero-3.jpg` — Rooms & dining (Home slideshow 3)
- `about-palms.jpg` — Hotel grounds & palm trees (Home About & Gallery)
- `room-standard.jpg` — Standard AC Room (Rooms & Gallery)
- `room-deluxe.jpg` — Deluxe AC Room (Home, Rooms & Gallery)
- `room-family.jpg` — Family AC Room (Rooms & Gallery)
- `view-palm.jpg` — Palm Garden View (Rooms interactive view)
- `view-pool.jpg` — Poolside View (Rooms interactive view)
- `view-courtyard.jpg` — Courtyard View (Rooms interactive view)
- `pool-slides.jpg` — Pool & water slides (Home, Pool & Gallery)
- `pool-deck.jpg` — Poolside deck (Pool & Gallery)
- `pool-family.jpg` — Child-friendly pool zone (Pool)
- `event-hall.jpg` — Event hall (Home & Gallery)
- `dining-restaurant.jpg` — Restaurant & kitchen (Gallery)
- `gallery-1.jpg` — Additional hotel highlight (Home)

Until you add these files, the website automatically shows light-shaded placeholder illustrations with the exact filename label.

---

## Step 2: Set Up Google Sheet & Google Apps Script (Free Backend)

1. Go to [Google Sheets](https://sheets.google.com) and create a **Blank spreadsheet** (e.g., `Hotel Royal Hills Bookings`).
2. In the top menu, click **Extensions** -> **Apps Script**.
3. Delete any starter code in `Code.gs` and paste the entire contents of `google-apps-script/Code.gs` from this project.
4. Near the top of `Code.gs`, update these two lines:
   - `const HOTEL_EMAIL = "your-hotel-email@example.com";` (where new booking alerts will be sent)
   - `const ADMIN_PASSWORD = "YourStrongStaffPassword";` (password for `admin.html`)
5. Click **Save** (disk icon).
6. Click **Deploy** -> **New deployment**.
   - Click the gear icon next to "Select type" and choose **Web app**.
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Click **Deploy**.
   - Google will ask you to **Authorize access** (review permissions -> Advanced -> Go to project -> Allow) so the script can write to your Sheet and send emails.
7. Copy the **Web app URL** (it ends in `/exec`).

---

## Step 3: Connect the Website to Google Apps Script

1. Open `assets/js/config.js`.
2. Paste your Web App URL into `GOOGLE_SCRIPT_URL`:
   ```js
   GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",
   ```
3. Save the file.

> **Note:** Before `GOOGLE_SCRIPT_URL` is set, the site works in **Local Preview Mode** (saving bookings in your browser's `localStorage` and using `LOCAL_DEMO_PASSWORD` = `royalhills2026` in `admin.html`).

---

## Step 4: Add Hotel Phone, WhatsApp & Address in Admin

1. Open `admin.html` in your browser.
2. Sign in with your `ADMIN_PASSWORD`.
3. Scroll to **Update Hotel Phone, WhatsApp & Address**, enter your real numbers and address, and click **Save Contact Details**.
4. The **Call** and **WhatsApp** buttons across the public website will automatically start using those numbers.

---

## Step 5: Host the Website for Free

Upload the entire folder to any free static host:
- **Netlify Drop:** Drag and drop the project folder at [app.netlify.com/drop](https://app.netlify.com/drop)
- **GitHub Pages** or **Vercel** or **Cloudflare Pages**

---

## What Is Currently Missing (Needs Your Input)
- **Your attached photos** (not included in the workspace — add them to `assets/images/`).
- **Room tariff / prices** (not invented — rooms currently show "Tariff on Request").
- **Exact street address / Google Maps pin** (can be updated in `admin.html`).
- **Hotel email address** (for `HOTEL_EMAIL` in `google-apps-script/Code.gs`).
- **Staff Admin password** (for `ADMIN_PASSWORD` in `google-apps-script/Code.gs`).
