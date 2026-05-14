# SecureID – Employee ID Card Generator & Management System
### Project Report

---

**Project Name:** SecureID
**Type:** Full-Stack Web Application
**Year:** 2026

---

## 1. INTRODUCTION

### 1.1 Overview

SecureID is a web-based Employee ID Card Generator and Management System that allows organizations to create, customize, preview, download, and manage professional employee identification cards entirely through a browser. The system eliminates the need for expensive proprietary ID card software by providing a zero-installation, open-source alternative built on modern web technologies.

The application is divided into two parts:
- A **frontend** consisting of three HTML pages (Portal, ID Generator, Admin Panel)
- A **backend** built with Node.js and Express.js that handles API requests, server-side rendering, and persistent data storage

### 1.2 Purpose

In any organization, employee ID cards are essential for:
- Physical access control and security
- Professional identity verification
- Event and visitor management
- Internal department identification

Traditional ID card creation involves dedicated hardware printers, proprietary software licenses, and significant cost. SecureID solves this by providing a browser-based platform where HR personnel or administrators can generate print-ready ID cards in minutes.

### 1.3 Problem Statement

Organizations — especially small and medium enterprises, colleges, and event organizers — face the following challenges:

- High cost of licensed ID card software (USD 500–2000/year)
- No real-time preview during card design
- No centralized record of issued ID cards
- Difficulty tracking who created which card and when
- No admin oversight for card management

### 1.4 Objectives

- Provide a web-based platform for creating professional employee ID cards
- Enable real-time live preview as data is entered into the form
- Embed QR codes containing employee information for quick scanning
- Allow photo upload and multiple design theme selection
- Enable high-resolution PNG download of the generated card
- Maintain a history of up to 12 recently created cards
- Provide an admin panel for managing users, login history, and card records
- Store card data persistently using a lightweight JSON database on the server

### 1.5 System Users

| User | Role |
|------|------|
| Employee / End User | Registers, logs in, creates and downloads ID cards |
| Administrator | Accesses admin panel to view and manage all records |

---

## 2. LITERATURE SURVEY

### 2.1 Existing Systems and Tools

**2.1.1 Adobe Express ID Card Maker**
Adobe Express provides online ID card templates with drag-and-drop design. However, it requires a paid subscription, does not support QR code embedding tied to employee data, and provides no backend data management or admin oversight. It is purely a design tool.

**2.1.2 Canva**
Canva offers thousands of ID card design templates and is widely used. However, it lacks backend persistence, has no QR code generation linked to employee records, and provides no organizational management features. Each card is a standalone design with no data tracking.

**2.1.3 IDFlow / Badgemaker / CardPresso**
These are dedicated ID card software solutions with hardware integration (card printers, laminators). They are powerful but expensive, require installation on Windows/Mac, and are overkill for small organizations. Licensing costs range from USD 200 to USD 2000.

**2.1.4 Google Forms + Apps Script**
Some organizations collect employee data via Google Forms and auto-generate cards using Google Apps Script. This approach lacks real-time preview, professional card design, QR code integration, and a dedicated admin interface.

### 2.2 Research on Key Technologies

**2.2.1 QR Codes in Identification Systems**
QR codes (Quick Response codes) have become a standard in identification and access control systems due to their high data density (up to 4,296 alphanumeric characters) and fast scanning capability. Embedding employee data such as ID, name, role, and expiry date in QR codes significantly speeds up verification at entry points. (ISO/IEC 18004:2015)

**2.2.2 Web Storage API (localStorage)**
The Web Storage API provides a key-value store in the browser with approximately 5MB capacity per origin. It is synchronous, easy to use, and widely supported. While not suitable for sensitive production data without encryption, it is effective for client-side session management and history storage in prototype and small-scale applications. (MDN Web Docs, 2024)

**2.2.3 html2canvas for Client-Side Image Export**
html2canvas is a JavaScript library that renders HTML elements onto an HTML5 Canvas, enabling PNG export without any server-side processing. It supports CSS styling, images, and gradients. At scale: 3, it produces 3x resolution output suitable for printing. (html2canvas v1.4.1 Documentation)

**2.2.4 LowDB as a Lightweight JSON Database**
LowDB is a small local JSON database for Node.js powered by native JSON file I/O. It supports async read/write operations and is ideal for prototypes, small tools, and applications where a full database server is unnecessary. It stores data as a plain JSON file, making it human-readable and easy to back up. (LowDB GitHub, typicode)

**2.2.5 Express.js for REST APIs**
Express.js is the most widely used Node.js web framework. It provides a minimal and flexible routing system, middleware support, and easy integration with template engines like EJS. Its unopinionated design makes it suitable for both REST APIs and server-rendered web applications. (Express.js Official Docs)

### 2.3 Gap Analysis

| Feature | Adobe Express | Canva | IDFlow | SecureID |
|---------|--------------|-------|--------|----------|
| Real-time preview | No | Partial | Yes | Yes |
| QR code with employee data | No | No | Yes | Yes |
| Admin oversight panel | No | No | Partial | Yes |
| PNG download | Yes | Yes | Yes | Yes |
| No installation needed | Yes | Yes | No | Yes |
| Free and open source | No | No | No | Yes |
| History management | No | No | Partial | Yes |
| Server-side data storage | No | No | Yes | Yes |
| User authentication | No | Yes | Yes | Yes |

---

## 3. TOOLS AND TECHNOLOGIES USED

### 3.1 Frontend Technologies

#### 3.1.1 HTML5
HTML5 is the markup language used to structure all three frontend pages. Key HTML5 features used in SecureID:
- Semantic elements for layout structure
- Input type="file" for photo upload
- Input type="date" for expiry date picker
- Input type="password" with autocomplete attributes
- Form validation attributes (required, minlength)

#### 3.1.2 CSS3
CSS3 is used for all styling across the application. Key CSS3 features used:
- **CSS Custom Properties (Variables):** All colors, gradients, and shadows are defined as variables in :root for easy theming
- **CSS Grid Layout:** Two-column form/preview layout and responsive history card grid using grid-template-columns with auto-fit and minmax()
- **CSS Flexbox:** Navigation bars, header, and button groups
- **CSS Animations (@keyframes):** Glitter sweep background animation, pulsing logo glow effect
- **CSS Transitions:** Hover effects on cards (translateY, box-shadow, border-color)
- **Media Queries:** Responsive breakpoint at 980px and 640px for mobile/tablet layouts
- **Backdrop-filter:** Blur effect on card header overlay

#### 3.1.3 Vanilla JavaScript (ES6+)
No frontend framework is used — the entire client-side logic is written in plain JavaScript using modern ES6+ features:
- Arrow functions, template literals, destructuring
- async/await for API calls (fetch)
- DOM manipulation (createElement, innerHTML, textContent)
- Event listeners (input, submit, change, click)
- localStorage API for client-side persistence
- FileReader API for photo upload to base64
- Spread operator for object merging

### 3.2 Backend Technologies

#### 3.2.1 Node.js (v18+)
Node.js is the JavaScript runtime used to run the backend server. It provides:
- Non-blocking I/O for handling concurrent requests
- npm ecosystem for package management
- Built-in path and fs modules used for file path resolution

#### 3.2.2 Express.js (v4.22)
Express.js is the web framework used for:
- Defining HTTP routes (GET, POST)
- Middleware stack (body parsing, static file serving)
- Integrating EJS as the view engine
- Modular routing via express.Router()

#### 3.2.3 EJS – Embedded JavaScript Templates (v3.1)
EJS is the server-side template engine used to render dynamic HTML pages:
- create.ejs – ID card creation form
- dashboard.ejs – Lists all server-stored ID cards
- documentation.ejs – Usage guide
- partials/header.ejs and footer.ejs – Shared layout components

#### 3.2.4 LowDB (v7.0)
LowDB is the JSON file-based database used for persistent server-side storage:
- Stores all created ID cards in data/ids.json
- Supports async read() and write() operations
- Uses JSONFile adapter for file I/O
- Zero configuration — no database server required

### 3.3 Third-Party Libraries

#### 3.3.1 QRCode.js (Client-side)
- **Version:** 1.0.0 (CDN)
- **Purpose:** Generates QR codes in the browser and renders them into a DOM element
- **Usage:** Called on every renderPreview() to embed a fresh QR code in the card preview
- **CDN:** cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js

#### 3.3.2 qrcode (npm, Server-side)
- **Version:** 1.5.4
- **Purpose:** Generates QR code as a base64 PNG data URL on the server
- **Usage:** Called in POST /api/create to embed QR in the stored ID object
- **Method:** qrcode.toDataURL(data, { width: 220 })

#### 3.3.3 html2canvas (v1.4.1)
- **Version:** 1.4.1 (CDN)
- **Purpose:** Captures the HTML ID card preview element and converts it to a PNG image
- **Usage:** Called in downloadPNG() with scale: 3 for high-resolution output
- **CDN:** cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js

#### 3.3.4 Font Awesome (v6.5)
- **Version:** 6.5.0 (CDN)
- **Purpose:** Icon library providing all icons used in the UI
- **Icons used:** fa-shield-halved (logo), fa-id-card-clip, fa-user-gear, fa-user (placeholder), fa-eye / fa-eye-slash (password toggle)

#### 3.3.5 nodemon (v3.1 – Dev Dependency)
- **Purpose:** Automatically restarts the Node.js server when source files change during development
- **Usage:** npm run dev triggers nodemon app.js

### 3.4 Development Tools

| Tool | Purpose |
|------|---------|
| Visual Studio Code | Code editor |
| Node.js + npm | Runtime and package management |
| nodemon | Auto-restart during development |
| Browser DevTools | Debugging, CSS inspection, localStorage inspection |
| Git | Version control |

### 3.5 Technology Stack Summary

    +--------------------------------------------------+
    |              SecureID Tech Stack                 |
    +--------------------------------------------------+
    | Frontend  | HTML5, CSS3, Vanilla JavaScript      |
    | Backend   | Node.js, Express.js                  |
    | Templating| EJS (Embedded JavaScript)            |
    | Database  | LowDB (JSON file)                    |
    | QR Code   | QRCode.js (client), qrcode (server)  |
    | Export    | html2canvas                          |
    | Icons     | Font Awesome 6.5                     |
    | Dev Tool  | nodemon                              |
    +--------------------------------------------------+

---

## 4. DFD DIAGRAMS (DATA FLOW DIAGRAMS)

### 4.1 DFD Level 0 – Context Diagram

The context diagram shows the entire SecureID system as a single process with external entities and data flows.

    +------------+                                      +------------+
    |            |  -- register / login credentials --> |            |
    |  END USER  |  -- employee card details ---------->|  SecureID  |
    |            |  <-- ID card preview (live) -------- |   System   |
    |            |  <-- PNG download ------------------ |            |
    +------------+                                      |            |
                                                        |            |
    +------------+                                      |            |
    |            |  -- admin password ---------------> |            |
    |   ADMIN    |  <-- users / logins / cards data --- |            |
    |            |  -- delete record request --------> |            |
    +------------+                                      +------------+
                                                              |
                                                              v
                                                    +------------------+
                                                    |   data/ids.json  |
                                                    |   (LowDB Store)  |
                                                    +------------------+

---

### 4.2 DFD Level 1 – Main Processes

Level 1 breaks the system into its four major processes.

    +------------+                  +---------------------+
    |  END USER  |---credentials--->| P1: Authentication  |
    +------------+                  |  (Register / Login) |
          |                         +---------------------+
          |                                  |
          |                           session flag
          |                           (localStorage)
          |                                  |
          v                                  v
    +------------+   card details   +---------------------+
    |  END USER  |----------------->| P2: ID Card Creator |
    +------------+                  |  (Preview + Save)   |
                                    +---------------------+
                                             |
                              +--------------+--------------+
                              |                             |
                              v                             v
                    +------------------+        +--------------------+
                    | localStorage     |        | POST /api/create   |
                    | secureIdHistory  |        | P3: Server Storage |
                    +------------------+        +--------------------+
                                                         |
                                                         v
                                                +------------------+
                                                |  data/ids.json   |
                                                |  (LowDB)         |
                                                +------------------+
                                                         |
                                                         v
                                               +--------------------+
                                               | P4: Admin Panel    |
                                               | (View / Delete)    |
                                               +--------------------+
                                                         ^
                                                         |
                                                  +----------+
                                                  |  ADMIN   |
                                                  +----------+

---

### 4.3 DFD Level 2 – ID Card Creation Process (P2 Expanded)

    +----------+   fullName, role,    +------------------------+
    |   USER   |   dept, empId,  ---->| P2.1: Form Input       |
    +----------+   expiry, theme,     |  Capture & Validate    |
                   photo, qrData      +------------------------+
                                               |
                                    validated form data
                                               |
                              +----------------+----------------+
                              |                                 |
                              v                                 v
                  +---------------------+          +----------------------+
                  | P2.2: Live Preview  |          | P2.3: QR Code        |
                  |  Renderer           |          |  Generator           |
                  |  (DOM update)       |          |  (QRCode.js)         |
                  +---------------------+          +----------------------+
                              |                                 |
                              +----------------+----------------+
                                               |
                                        rendered card
                                               |
                              +----------------+----------------+
                              |                |                |
                              v                v                v
                  +-------------+   +---------------+   +------------+
                  | P2.4: Save  |   | P2.5: Download|   | P2.6: Send |
                  | to History  |   | as PNG        |   | to Server  |
                  | (localStorage)|  | (html2canvas) |   | (fetch API)|
                  +-------------+   +---------------+   +------------+
                        |                                      |
                        v                                      v
                  secureIdHistory                      POST /api/create
                  (localStorage)                       --> data/ids.json

---

### 4.4 DFD Level 2 – Authentication Process (P1 Expanded)

    +----------+   username + password   +------------------------+
    |   USER   |------------------------>| P1.1: Input Validation |
    +----------+                         |  (length checks)       |
                                         +------------------------+
                                                    |
                                       +------------+------------+
                                       |                         |
                                  [Register]                 [Login]
                                       |                         |
                                       v                         v
                           +--------------------+   +----------------------+
                           | P1.2: Check        |   | P1.3: Verify         |
                           | Duplicate Username |   | Credentials          |
                           +--------------------+   +----------------------+
                                       |                         |
                                       v                         v
                           +--------------------+   +----------------------+
                           | P1.4: Store User   |   | P1.4: Record Login   |
                           | in localStorage    |   | Timestamp            |
                           | secureIdUsers      |   | secureIdLogins       |
                           +--------------------+   +----------------------+
                                                              |
                                                              v
                                                  +----------------------+
                                                  | P1.5: Set Session    |
                                                  | secureIdLoggedIn=true|
                                                  | Show App             |
                                                  +----------------------+

---

### 4.5 DFD Level 2 – Admin Panel Process (P4 Expanded)

    +----------+   admin password   +------------------------+
    |  ADMIN   |-------------------->| P4.1: Password Check  |
    +----------+                     |  (client-side)        |
                                     +------------------------+
                                                |
                                         [correct password]
                                                |
                                                v
                                     +------------------------+
                                     | P4.2: Load All Data    |
                                     |  from localStorage     |
                                     +------------------------+
                                                |
                              +-----------------+-----------------+
                              |                 |                 |
                              v                 v                 v
                  +----------------+  +---------------+  +---------------+
                  | P4.3: Render   |  | P4.4: Render  |  | P4.5: Render  |
                  | Users Table    |  | Login History |  | Cards Table   |
                  +----------------+  +---------------+  +---------------+
                              |                 |                 |
                              v                 v                 v
                  +----------------+  +---------------+  +---------------+
                  | P4.6: Delete   |  | P4.7: Delete  |  | P4.8: Delete  |
                  | User Record    |  | Login Record  |  | Card Record   |
                  +----------------+  +---------------+  +---------------+
                              |                 |                 |
                              +--------+--------+---------+-------+
                                       |
                                       v
                               Update localStorage
                               Refresh Tables

---

## 5. SCREENSHOTS OF THE PROJECT

> Note: The following section describes each screen of the SecureID application in detail, as it appears in the browser.

---

### Screenshot 1 – Landing Portal (home.html)

**URL:** frontend/home.html
**Description:**

The landing page is the first screen a user sees. It has a deep dark navy background (#0a0f1c) with a diagonal animated glitter sweep effect moving across the screen continuously. At the center:

- A large blue shield icon (Font Awesome fa-shield-halved) pulses with a glowing animation, alternating between a soft and bright blue glow every 3 seconds
- The title "SecureID Portal" is displayed in a large gradient text (white fading to blue) at 3.5rem
- A muted subtitle: "Enterprise-grade identification management and generation system."
- Two navigation cards in a responsive grid:
  - Left card: ID card clip icon, title "ID Generator", description about creating and downloading ID cards. On hover, the card lifts upward with a blue border glow
  - Right card: User-gear icon, title "Admin Panel", description about managing members and logs
- Footer: "© 2026 SecureID Systems. Authorized Access Only."

    +--------------------------------------------------+
    |  [Shield Icon - pulsing blue glow]               |
    |                                                  |
    |         SecureID Portal                          |
    |   Enterprise-grade identification system         |
    |                                                  |
    |  +--------------------+  +--------------------+ |
    |  | [ID Card Icon]     |  | [User Gear Icon]   | |
    |  | ID Generator       |  | Admin Panel        | |
    |  | Create, customize  |  | Manage members,    | |
    |  | and download IDs   |  | view login history | |
    |  +--------------------+  +--------------------+ |
    |                                                  |
    |     © 2026 SecureID Systems                      |
    +--------------------------------------------------+

---

### Screenshot 2 – Registration Screen (index.html)

**URL:** frontend/index.html (initial load)
**Description:**

A full-screen dark overlay with a centered white card (max-width 460px). The card has a subtle animated glitter effect. Contents:

- Large shield icon at top center
- Title: "Create Account" in blue
- Subtitle: "Join SecureID for secure ID generation"
- Username/Employee ID input field with placeholder "e.g. EMP-9821"
- Password input with a Font Awesome eye icon toggle (click to show/hide password)
- Green "Register" button (full width)
- Red error message area (hidden until validation fails)
- Link at bottom: "Already have an account? Login here"

Validation errors displayed:
- "Please fill both username and password"
- "Username must be at least 4 characters"
- "Password must be at least 6 characters"
- "Username / Employee ID already exists"

    +----------------------------------+
    |  [Shield Icon]                   |
    |  Create Account                  |
    |  Join SecureID for secure ID...  |
    |                                  |
    |  [Username / Employee ID ____]   |
    |  [Password _____________ [eye]]  |
    |                                  |
    |  [     Register (green)      ]   |
    |                                  |
    |  Already have an account?        |
    |  Login here                      |
    +----------------------------------+

---

### Screenshot 3 – Login Screen (index.html)

**URL:** frontend/index.html (after clicking "Login here")
**Description:**

Same dark overlay layout as registration. Contents:

- Shield icon at top
- Title: "Login to SecureID" in blue
- Subtitle: "Access your ID card dashboard"
- Username and Password fields with eye toggle
- Blue "Login" button
- Error message: "Incorrect username or password" (shown on failure)
- Link: "New user? Register here"

    +----------------------------------+
    |  [Shield Icon]                   |
    |  Login to SecureID               |
    |  Access your ID card dashboard   |
    |                                  |
    |  [Username / Employee ID ____]   |
    |  [Password _____________ [eye]]  |
    |                                  |
    |  [      Login (blue)         ]   |
    |                                  |
    |  New user? Register here         |
    +----------------------------------+

---

### Screenshot 4 – ID Card Generator – Main App (index.html after login)

**URL:** frontend/index.html (after successful login)
**Description:**

The full application is revealed after login. The layout is a two-column CSS Grid on desktop.

**Header Bar (top):**
- Left: SecureID logo with shield icon in blue
- Right: Red "Logout" button

**Left Column – Form Panel:**
- Section title: "Create New ID"
- Subtitle: "Enter employee details to generate a professional ID card."
- A 2-column form grid:
  - Full Name input
  - Role / Job Title input
  - Department input
  - Employee ID input
  - Expiry Date (date picker)
  - Design Theme dropdown (Modern Gradient / Classic Blue / Corporate Dark)
  - Full-width photo file upload (JPG/PNG)
  - Full-width QR Code Data input (optional)
- Three action buttons:
  - Save to History (green)
  - Download PNG (blue)
  - Clear Form (red)

**Right Column – Live Preview Card:**
The ID card preview updates in real time as the user types. It shows:
- Card header: "SECUREID" with shield icon
- Employee photo (or placeholder user icon)
- Employee name (large, bold, white)
- Role/Job Title
- Details grid: Department, Employee ID, Expiry Date
- QR code box (white background, 110x110px)
- Footer: "AUTHORIZED PERSONNEL"

    +---------------------------+  +------------------+
    | [SecureID Logo]  [Logout] |  |                  |
    +---------------------------+  |                  |
    |                           |  |                  |
    | Create New ID             |  |  [SECUREID Logo] |
    |                           |  |                  |
    | Full Name  [__________]   |  |  [Photo / Icon]  |
    | Role       [__________]   |  |                  |
    | Department [__________]   |  |  Full Name       |
    | Employee ID[__________]   |  |  Role            |
    | Expiry     [date picker]  |  |                  |
    | Theme      [dropdown  ]   |  |  Dept | EmpID    |
    | Photo      [file input]   |  |  Expiry          |
    | QR Data    [__________]   |  |                  |
    |                           |  |  [QR Code Box]   |
    | [Save] [Download] [Clear] |  |                  |
    +---------------------------+  | AUTHORIZED PERS..|
                                   +------------------+

---

### Screenshot 5 – Live Preview with Data Filled

**Description:**
When the user fills in the form fields, the right-side preview card updates instantly without any page reload. For example:
- Name: "Sarah Connor" appears in large bold white text
- Role: "Systems Engineer" appears below the name
- Department: "IT Security", Employee ID: "EMP-9821", Expiry: "31-12-2027" appear in the details grid
- A QR code is generated and displayed in the white box
- If a photo is uploaded, it replaces the placeholder icon

The card background changes based on theme:
- Modern Gradient: deep blue gradient (135deg, #1e3a8a to #1e40af)
- Classic Blue: solid #1e40af
- Corporate Dark: dark #111827

---

### Screenshot 6 – Saved IDs History Section

**Description:**
Below the main two-column layout, a full-width section shows previously saved cards in a responsive grid (auto-fill, minimum 220px per card). Each history card shows:
- Employee name in bold
- Employee ID
- Timestamp of when it was saved
- Clicking any card reloads all its data into the form and re-renders the preview

If no cards are saved: "No saved IDs yet" is shown centered.

    +------------------+  +------------------+  +------------------+
    |  Sarah Connor    |  |  John Smith      |  |  Priya Sharma    |
    |  EMP-9821        |  |  EMP-1042        |  |  EMP-3310        |
    |  23 Apr 2026     |  |  22 Apr 2026     |  |  21 Apr 2026     |
    +------------------+  +------------------+  +------------------+

---

### Screenshot 7 – Admin Panel – Password Screen (admin.html)

**URL:** frontend/admin.html
**Description:**

A centered authentication box on a dark background with pulsing glow animation:
- SecureID Admin logo with shield icon
- Title: "Admin Access"
- Subtitle: "Enter admin password to continue"
- Password input field
- "Login to Admin Panel" blue button
- Error message: "Incorrect password. Try again." (shown on wrong password)

    +----------------------------------+
    |  [Shield Icon - glowing]         |
    |  SecureID Admin                  |
    |  Admin Access                    |
    |  Enter admin password to cont... |
    |                                  |
    |  [Password ____________________] |
    |  [  Login to Admin Panel (blue)] |
    |                                  |
    +----------------------------------+

---

### Screenshot 8 – Admin Panel – Dashboard (admin.html after login)

**Description:**
After correct password entry, the full admin dashboard is revealed with three data sections, each in a dark card with glitter animation:

**Section 1 – Registered Members:**
- Summary: "Total Registered: 3"
- Table: Username/Employee ID | Registration Time | Action
- Delete button (red) on each row

**Section 2 – Login History:**
- Table: Username | Login Time | Action
- Delete button on each row

**Section 3 – ID Card Creations:**
- Summary: "Total ID Cards Created: 5"
- Table: Employee ID | Full Name | Role | Department | Expiry | Created At | Theme | Action

    +--------------------------------------------------+
    |  [Shield] SecureID Admin Panel                   |
    +--------------------------------------------------+
    |  Registered Members          Total: 3            |
    |  Username    | Reg. Time          | Action        |
    |  EMP-9821    | 23 Apr 2026 10:00  | [Delete]      |
    |  EMP-1042    | 22 Apr 2026 09:30  | [Delete]      |
    +--------------------------------------------------+
    |  Login History                                   |
    |  Username    | Login Time         | Action        |
    |  EMP-9821    | 23 Apr 2026 10:05  | [Delete]      |
    +--------------------------------------------------+
    |  ID Card Creations           Total: 2            |
    |  EmpID  | Name    | Role | Dept | Expiry | Theme  |
    |  EMP-9821| Sarah  | Eng  | IT   | 2027   | modern |
    +--------------------------------------------------+
    |              [ Refresh Data ]                    |
    +--------------------------------------------------+

---

### Screenshot 9 – Server-Side Dashboard (/dashboard)

**URL:** http://localhost:3000/dashboard
**Description:**
Rendered by Express using dashboard.ejs. Shows all IDs stored in the JSON database:
- Navigation bar: Dashboard (active) | Create New ID | Documentation
- Title: "Dashboard"
- Subtitle: "Overview of all generated employee IDs (N total)"
- Each ID displayed as a mini card with: photo/placeholder, name, role, department, employee ID, expiry, QR code, creation date
- If no IDs exist: empty state with link to create the first ID

---

### Screenshot 10 – Server-Side Create Form (/create)

**URL:** http://localhost:3000/create
**Description:**
Rendered by Express using create.ejs:
- Navigation bar: Dashboard | Create New ID (active) | Documentation
- Form fields: Full Name, Role, Department, Employee ID, Expiry Date, Theme, Photo URL
- Live preview card on the right (powered by backend/script.js)
- "Generate ID Card" submit button that calls POST /api/create

---

## 6. OUTPUT OF THE PROJECT

### 6.1 Output 1 – Successful User Registration

When a new user fills in a valid username (min 4 chars) and password (min 6 chars) and clicks Register:

    Alert popup: "Registration successful! Please log in with your new credentials."

    localStorage after registration:
    secureIdUsers = {
      "EMP-9821": {
        "password": "mypass123",
        "registeredAt": "2026-04-23T10:00:00.000Z"
      }
    }

    Screen transitions to: Login Screen

---

### 6.2 Output 2 – Successful Login

When a registered user enters correct credentials and clicks Login:

    localStorage after login:
    secureIdLogins = [
      { "username": "EMP-9821", "loggedAt": "2026-04-23T10:05:00.000Z" }
    ]
    secureIdLoggedIn = "true"

    Screen transitions to: Main ID Card Generator App
    renderPreview() is called → default card preview is shown
    loadHistory() is called → history grid is populated

---

### 6.3 Output 3 – Live ID Card Preview

As the user types in the form fields, the preview card updates in real time:

    Input:
      Full Name    → "Sarah Connor"
      Role         → "Systems Engineer"
      Department   → "IT Security"
      Employee ID  → "EMP-9821"
      Expiry       → 2027-12-31
      Theme        → Modern Gradient

    Output (Preview Card):
    +------------------------------------------+
    |  [Shield] SECUREID                        |
    +------------------------------------------+
    |         [Photo or User Icon]              |
    |         Sarah Connor                      |
    |         Systems Engineer                  |
    |                                           |
    |  Department    |  Employee ID             |
    |  IT Security   |  EMP-9821                |
    |  Expiry: 31-12-2027                       |
    |                                           |
    |  [QR Code - 98x98px white box]            |
    |                                           |
    |       AUTHORIZED PERSONNEL                |
    +------------------------------------------+

    QR Code contains: "EMP-9821" (or custom QR data if entered)

---

### 6.4 Output 4 – Save to History

When the user clicks "Save to History":

    Alert popup: "Saved to history!"

    localStorage after save:
    secureIdHistory = [
      {
        "name": "Sarah Connor",
        "empId": "EMP-9821",
        "role": "Systems Engineer",
        "dept": "IT Security",
        "expiry": "31-12-2027",
        "theme": "modern",
        "timestamp": "23 Apr 2026, 10:30 AM",
        "expiryRaw": "2027-12-31",
        "qrRaw": "EMP-9821"
      }
    ]

    History grid updates to show the new card entry.

---

### 6.5 Output 5 – PNG Download

When the user clicks "Download PNG":

    html2canvas renders #previewCard at scale: 3 (3x resolution)
    Output file: SecureID_EMP-9821.png
    Resolution: approximately 1200x1800px (3x the card dimensions)
    Format: PNG with transparent background support
    Browser downloads the file automatically to the Downloads folder

---

### 6.6 Output 6 – Server-Side API Response (POST /api/create)

When the server-side form is submitted via POST /api/create:

    Request Body (JSON):
    {
      "fullName": "Sarah Connor",
      "role": "Systems Engineer",
      "department": "IT Security",
      "empId": "EMP-9821",
      "expiry": "2027-12-31",
      "theme": "modern-gradient",
      "photoUrl": ""
    }

    Server Response (JSON):
    {
      "success": true,
      "id": {
        "id": "1714000000000",
        "fullName": "Sarah Connor",
        "role": "Systems Engineer",
        "department": "IT Security",
        "empId": "EMP-9821",
        "expiry": "2027-12-31",
        "theme": "modern-gradient",
        "photoUrl": "",
        "createdAt": "2026-04-23T10:30:00.000Z",
        "qrCodeDataUrl": "data:image/png;base64,iVBORw0KGgo..."
      }
    }

    data/ids.json after write:
    {
      "ids": [
        {
          "id": "1714000000000",
          "fullName": "Sarah Connor",
          ...
          "qrCodeDataUrl": "data:image/png;base64,..."
        }
      ]
    }

---

### 6.7 Output 7 – Admin Panel Data View

After logging into the admin panel with the correct password:

    Registered Members Table:
    +------------------+----------------------+----------+
    | Username/Emp ID  | Registration Time    | Action   |
    +------------------+----------------------+----------+
    | EMP-9821         | 23 Apr 2026, 10:00 AM| [Delete] |
    | EMP-1042         | 22 Apr 2026, 09:30 AM| [Delete] |
    +------------------+----------------------+----------+

    Login History Table:
    +------------------+----------------------+----------+
    | Username         | Login Time           | Action   |
    +------------------+----------------------+----------+
    | EMP-9821         | 23 Apr 2026, 10:05 AM| [Delete] |
    | EMP-9821         | 23 Apr 2026, 02:15 PM| [Delete] |
    +------------------+----------------------+----------+

    ID Card Creations Table:
    +----------+--------------+----------+----------+------------+--------+
    | Emp ID   | Full Name    | Role     | Dept     | Expiry     | Theme  |
    +----------+--------------+----------+----------+------------+--------+
    | EMP-9821 | Sarah Connor | Sys. Eng | IT Sec   | 31-12-2027 | modern |
    +----------+--------------+----------+----------+------------+--------+

---

### 6.8 Output 8 – Validation Error Outputs

    Registration – Duplicate username:
    Error: "Username / Employee ID already exists"

    Registration – Short password:
    Error: "Password must be at least 6 characters"

    Login – Wrong credentials:
    Error: "Incorrect username or password"

    Save to History – No Employee ID:
    Alert: "Please enter at least Employee ID"

    API – Missing required fields:
    HTTP 400 Response: { "error": "Full Name and Employee ID are required" }

    Admin – Wrong password:
    Error: "Incorrect password. Try again."

---

### 6.9 Output 9 – Server Console Output

When the server starts successfully:

    > node app.js
    SecureID running → http://localhost:3000

When a card is created via API:
    POST /api/create 200 45ms

When the dashboard is accessed:
    GET /dashboard 200 12ms

---

### 6.10 Output 10 – Logout

When the user clicks Logout and confirms:

    Confirmation dialog: "Do you want to logout?"
    On confirm:
      localStorage.removeItem('secureIdLoggedIn')
      page reloads → Registration screen is shown again

---

## 7. REFERENCES

1. Node.js Foundation. Node.js Official Documentation.
   https://nodejs.org/en/docs

2. OpenJS Foundation. Express.js 4.x API Reference.
   https://expressjs.com/en/4x/api.html

3. EJS Contributors. EJS – Embedded JavaScript Templating.
   https://ejs.co/#docs

4. Typicode. LowDB – Small local JSON database.
   https://github.com/typicode/lowdb

5. soldair. qrcode – QR code generator for Node.js.
   https://www.npmjs.com/package/qrcode

6. davidshimjs. QRCode.js – Cross-browser QR code generator.
   https://github.com/davidshimjs/qrcodejs

7. Niklas von Hertzen. html2canvas – Screenshots with JavaScript.
   https://html2canvas.hertzen.com/documentation

8. Font Awesome. Font Awesome 6 – Icon Library and Toolkit.
   https://fontawesome.com/docs/web/

9. Mozilla Developer Network. Web Storage API – localStorage.
   https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

10. Mozilla Developer Network. FileReader API.
    https://developer.mozilla.org/en-US/docs/Web/API/FileReader

11. Mozilla Developer Network. CSS Custom Properties (Variables).
    https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties

12. Mozilla Developer Network. CSS Grid Layout.
    https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout

13. Mozilla Developer Network. Fetch API.
    https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

14. ISO/IEC 18004:2015. Information technology – QR Code bar code symbology specification.
    https://www.iso.org/standard/62021.html

15. Nodemon Contributors. Nodemon – Monitor for changes and restart Node.js.
    https://nodemon.io/

16. npm Inc. npm Documentation – Node Package Manager.
    https://docs.npmjs.com/

17. Haverbeke, Marijn. Eloquent JavaScript, 3rd Edition. No Starch Press, 2018.
    https://eloquentjavascript.net/

18. Casciaro, Mario and Mammino, Luciano. Node.js Design Patterns, 3rd Edition. Packt Publishing, 2020.

19. CSS-Tricks. A Complete Guide to CSS Grid.
    https://css-tricks.com/snippets/css/complete-guide-grid/

20. W3Schools. HTML5 Tutorial and Reference.
    https://www.w3schools.com/html/

---

*End of Report*

**SecureID – Employee ID Card Generator & Management System**
*Node.js | Express.js | HTML5 | CSS3 | JavaScript | LowDB | EJS*
*2026*
