================================================================================
DIGITAL CONTACT MANAGEMENT SYSTEM (MY CONTACT BOOK)
Multi-Page Front-End Prototype (HTML5 & CSS3 Only)
================================================================================

PROJECT OVERVIEW
----------------
This digital contact book prototype replaces traditional physical diaries with 
a fast, centralized, accessible digital contact management interface. It solves 
the problems of handwritten phone books (lost records, slow lookups, difficulty 
updating or categorizing contacts) while maintaining zero build friction.

No JavaScript, programming language runtime, frameworks, or external CDNs/libraries 
(no React, Vue, jQuery, Bootstrap, FontAwesome, etc.) are used. Every icon is an 
accessible inline SVG or emoji, and the entire system runs off a single shared 
stylesheet (`css/style.css`).


HOW TO RUN / VIEW THE PROTOTYPE
-------------------------------
No server, installation, or build step is required:
1. Navigate into the `digital-contact-book/` folder.
2. Double-click any `.html` file (e.g. `index.html`) to open it directly in any modern 
   web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, Opera).
3. All internal links and stylesheets use relative file paths for 100% offline portability.


FILE STRUCTURE
--------------
digital-contact-book/
├── index.html            (All Contacts: 12 realistic sample contacts, sorted A to Z)
├── favorites.html        (Favorite Contacts: starred contacts + empty state reference)
├── recent.html           (Recently Added: 5 newest contacts with "New" badges & dates)
├── search.html           (Search Box + 26-letter A–Z jump anchor index bar)
├── contact-details.html  (Full single contact profile view with tel: and mailto: links)
├── add-contact.html      (Add contact form with HTML5 inputs and validation)
├── edit-contact.html     (Edit contact form pre-filled with existing data)
├── delete-contact.html   (Centered delete safety confirmation warning card)
├── success.html          (Action feedback confirmation card with navigation paths)
├── css/
│   └── style.css         (Single shared responsive stylesheet organized in 11 sections)
└── README.txt            (Project documentation and prototype roadmap)


WHAT WORKS NOW (PURE HTML5 & CSS3)
----------------------------------
1. Multi-Page Navigation:
   - Header brand links, primary "+ Add Contact" button, and main navigation bar 
     (All Contacts, Favorites, Recently Added, Search).
   - Visual active states indicating the current page.

2. Responsive Design:
   - Flexible Grid: 3 columns on desktop, 2 columns on tablet, 1 column on mobile.
   - Fluid typography, touch-friendly touch targets, and mobile-friendly horizontal navigation.

3. Complete Contact Cards:
   - Initials avatar badges with colored gradients.
   - Category tags (Family, Friend, Work, Other) with distinct color coding.
   - Favorite star indicators (gold filled for favorites, outline for non-favorites).
   - Action buttons on each card (View -> Details, Edit -> Edit form, Delete -> Confirmation).

4. Anchor-Based A–Z Instant Jump Search:
   - On `search.html`, the A–Z bar uses intra-page `#letter-x` hash anchors to allow 
     users to jump immediately to any letter heading without latency.
   - "Back to letter bar" and "Back to top" navigation links.

5. Native Device Dialing & Emailing:
   - In `contact-details.html`, telephone numbers use `tel:` protocol links (opens default phone dialer/FaceTime).
   - Email addresses use `mailto:` protocol links (opens default mail client).

6. Native HTML5 Form Validation:
   - In `add-contact.html` and `edit-contact.html`: `required` fields (Full Name, Phone), 
     proper input types (`type="tel"`, `type="email"`, `type="text"`, `textarea`), 
     custom-styled select menus, and checkboxes.
   - Submitting the form simulates saving and routes straight to `success.html`.

7. Safe Deletion Workflow:
   - Clicking Delete opens a safety confirmation card in `delete-contact.html` before any action.


WHAT REQUIRES JAVASCRIPT OR A BACKEND SERVER IN FUTURE PHASES
-------------------------------------------------------------
Because this prototype is strictly HTML and CSS without any scripting runtime:
1. Persistent Data Storage:
   - Adding, editing, or deleting a contact does not yet write to LocalStorage, IndexedDB, 
     or a database (e.g., SQLite, PostgreSQL, MongoDB). Once the page reloads, sample data resets.
2. Dynamic Star/Favorite Toggling:
   - Clicking the star icon directly on a card to instantly add/remove favorites without a page reload 
     requires JavaScript event listeners or checkbox-hack state management.
3. Live Keystroke Search Filtering:
   - Real-time instant filtering of cards as the user types characters into the search bar 
     requires client-side JavaScript (`input` event filter) or backend query routing.
4. Dynamic Count Updates:
   - Automatically recomputing the total badge numbers (e.g. "12 Contacts", "7 Starred") 
     as contacts are added or removed requires state management logic.
5. Dynamic Routing to Specific Contact IDs:
   - Clicking "View" or "Edit" on different contacts currently showcases our primary detailed 
     sample ("Alexander Wright"); dynamic parameter passing (e.g. `?id=3`) requires JS or a server.


ACCESSIBILITY & CODE QUALITY
----------------------------
- Semantic HTML tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.
- Clear `<label for="...">` associations for screen readers and touch users.
- Prominent keyboard `:focus-visible` outlines for non-mouse navigation.
- High color contrast adhering to WCAG standards.
- CSS Variables in `:root` for easy maintenance of theme colors, spacing, and radius tokens.

<form action="success.html" method="GET" class="contact-form">

        <div class="form-grid">

          <!-- Full Name (Required, Pre-filled) -->
          <div class="form-group">
            <label for="contact-name" class="form-label">
              <span>Full Name <span class="required-star" title="Required">*</span></span>
              <span class="input-hint">First & Last</span>
            </label>
            <input type="text" id="contact-name" name="fullName" class="form-control" value="Alexander Wright" required
              autocomplete="name">
          </div>

          <!-- Phone Number (Required, type="tel", Pre-filled) -->
          <div class="form-group">
            <label for="contact-phone" class="form-label">
              <span>Phone Number <span class="required-star" title="Required">*</span></span>
              <span class="input-hint">Direct line</span>
            </label>
            <input type="tel" id="contact-phone" name="phone" class="form-control" value="+1 (555) 234-5678" required
              autocomplete="tel">
          </div>

          <!-- Email Address (type="email", Pre-filled) -->
          <div class="form-group">
            <label for="contact-email" class="form-label">
              <span>Email Address</span>
              <span class="input-hint">Optional</span>
            </label>
            <input type="email" id="contact-email" name="email" class="form-control"
              value="alexander.wright@company.org" autocomplete="email">
          </div>

          <!-- Category (Select, Pre-filled) -->
          <div class="form-group">
            <label for="contact-category" class="form-label">
              <span>Category</span>
              <span class="input-hint">Group tag</span>
            </label>
            <select id="contact-category" name="category" class="form-control">
              <option value="Family">Family</option>
              <option value="Friend">Friend</option>
              <option value="Work" selected>Work</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <!-- Physical Address (Full width, Pre-filled) -->
          <div class="form-group form-group-full">
            <label for="contact-address" class="form-label">
              <span>Physical Address</span>
              <span class="input-hint">Street, City, State, ZIP</span>
            </label>
            <input type="text" id="contact-address" name="address" class="form-control"
              value="742 Evergreen Terrace, Suite 300, Springfield, OR 97477" autocomplete="street-address">
          </div>

          <!-- Favorite Checkbox (Full width, Pre-checked) -->
          <div class="form-group form-group-full">
            <label class="checkbox-label" for="contact-favorite">
              <input type="checkbox" id="contact-favorite" name="isFavorite" value="yes" class="checkbox-input" checked>
              <span>⭐ Mark this contact as a Favorite (pins to Favorites tab)</span>
            </label>
          </div>

          <!-- Notes Textarea (Full width, Pre-filled) -->
          <div class="form-group form-group-full">
            <label for="contact-notes" class="form-label">
              <span>Notes & Background</span>
              <span class="input-hint">Context, meeting notes, preferences</span>
            </label>
            <textarea id="contact-notes" name="notes"
              class="form-control">Met at the 2026 Tech Leadership Summit. Lead project engineer for cloud infrastructure and microservices migration. Prefers contact via email during business hours (9:00 AM – 5:00 PM PST).</textarea>
          </div>

        </div>

        <!-- Form Action Buttons: Cancel links back to contact-details.html -->
        <div class="form-actions">
          <a href="contact-details.html" class="btn btn-secondary">
            <svg viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span>Cancel</span>
          </a>
          <button type="submit" class="btn btn-primary">
            <svg viewBox="0 0 24 24">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="17 21 17 13 7 13 7 21"></polyline>
              <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
            <span>Save Changes</span>
          </button>
        </div>

      </form>