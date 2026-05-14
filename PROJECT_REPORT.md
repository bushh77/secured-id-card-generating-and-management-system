# SecureID – Employee ID Card Generator & Management System
## Project Report

---

**Project Title:** SecureID – Employee ID Card Generator & Management System
**Technology Stack:** Node.js | Express.js | HTML5 | CSS3 | JavaScript | LowDB | EJS
**Project Type:** Full-Stack Web Application
**Year:** 2026

---

## TABLE OF CONTENTS

1. Abstract
2. Introduction
3. Feasibility Study
4. Literature Survey
5. Modules Description
6. Software Requirements Specification (SRS)
7. System Design
8. Snapshots (Screen Descriptions)
9. Implementation
10. Coding
11. Conclusion
12. Future Enhancements
13. Bibliography

---

## 1. ABSTRACT

SecureID is a full-stack web application designed to streamline the creation, management, and administration of employee identification cards within an organization. The system provides a modern, browser-based interface that allows authorized users to generate professional ID cards with real-time live preview, embedded QR codes, custom design themes, and photo upload capabilities. Generated cards can be downloaded as high-resolution PNG images for printing or digital distribution.

The application is built using Node.js and Express.js on the backend, with EJS as the server-side templating engine and LowDB as a lightweight JSON-based persistent data store. The frontend leverages HTML5, CSS3, and Vanilla JavaScript, integrating third-party libraries such as QRCode.js for QR generation and html2canvas for image export. An administrative panel provides oversight of registered users, login activity, and card creation history.

SecureID addresses the common organizational need for a cost-effective, easy-to-deploy identification management system that requires no heavy database infrastructure, making it ideal for small to medium-sized enterprises, educational institutions, and event management organizations.

---

## 2. INTRODUCTION

### 2.1 Background

In modern organizations, employee identification cards serve as a critical component of physical security, access control, and professional identity. Traditional methods of ID card creation involve dedicated hardware, proprietary software, and significant cost. With the proliferation of web technologies, it is now feasible to build browser-based systems that replicate and even exceed the capabilities of traditional ID card software.

SecureID was conceived to fill this gap — providing a zero-installation, web-accessible platform for generating, previewing, and managing employee ID cards. The system is accessible from any modern browser and requires only a Node.js runtime on the server side.

### 2.2 Problem Statement

Organizations often face the following challenges in ID card management:

- High cost of proprietary ID card software and hardware
- Lack of centralized tracking of issued identification cards
- No real-time preview during card creation
- Difficulty in maintaining records of card issuance and employee data
- No accessible admin oversight for card management

### 2.3 Objectives

- Provide a web-based platform for creating professional employee ID cards
- Enable real-time live preview of the card as data is entered
- Embed QR codes containing employee information for quick scanning
- Allow photo upload and multiple design theme selection
- Enable PNG download of the generated card for printing
- Maintain a history of created cards accessible to the user
- Provide an admin panel for organizational oversight
- Store card data persistently using a lightweight JSON database

### 2.4 Scope

The system covers:
- User registration and login (client-side, localStorage-based)
- ID card creation with live preview
- QR code generation (both client-side and server-side)
- Card history management (up to 12 recent cards)
- PNG export of ID cards
- Admin panel for user, login, and card record management
- Server-side REST API for card creation and storage
- Server-rendered dashboard and documentation pages

---

## 3. FEASIBILITY STUDY

### 3.1 Technical Feasibility

The project uses well-established, widely supported technologies:

| Component | Technology | Feasibility |
|-----------|-----------|-------------|
| Backend Runtime | Node.js v18+ | Highly feasible – mature ecosystem |
| Web Framework | Express.js v4 | Highly feasible – industry standard |
| Template Engine | EJS v3 | Feasible – simple and lightweight |
| Database | LowDB v7 (JSON file) | Feasible for small-medium scale |
| QR Generation | qrcode npm + QRCode.js | Feasible – well-documented libraries |
| Image Export | html2canvas v1.4 | Feasible – browser-based canvas rendering |
| Frontend | HTML5/CSS3/JS | Fully feasible – no framework dependency |

All dependencies are available via npm and require no special hardware or OS configuration. The system can run on any machine with Node.js installed, including low-cost cloud instances.

### 3.2 Operational Feasibility

- The system has a simple, intuitive UI requiring minimal training
- Users can register and start creating ID cards within minutes
- The admin panel provides straightforward management without technical knowledge
- The application is responsive and works on desktop and tablet browsers
- No installation is required on the client side — only a browser is needed

### 3.3 Economic Feasibility

| Cost Factor | Traditional System | SecureID |
|-------------|-------------------|----------|
| Software License | $500–$2000/year | Free (open source stack) |
| Database | $100–$500/month | Free (JSON file) |
| Hosting | Dedicated server | $5–$20/month (VPS) |
| Maintenance | High | Low |
| Training | Extensive | Minimal |

SecureID is economically viable for organizations of all sizes. The entire stack is open-source with zero licensing costs. Hosting on a basic VPS or cloud instance (e.g., AWS EC2 t2.micro, Heroku free tier) keeps operational costs minimal.

### 3.4 Schedule Feasibility

The project can be developed and deployed within a short timeline:
- Requirements & Design: 1 week
- Frontend Development: 1–2 weeks
- Backend Development: 1 week
- Testing & Debugging: 3–5 days
- Deployment: 1–2 days

Total estimated timeline: 4–5 weeks for a single developer.

---

## 4. LITERATURE SURVEY

### 4.1 Existing Systems

**4.1.1 Adobe Express ID Card Maker**
Adobe Express provides online ID card templates but requires a subscription, lacks QR code embedding, and does not offer organizational data management or admin oversight.

**4.1.2 Canva**
Canva offers design templates including ID cards but is purely a design tool with no backend data persistence, no QR code generation tied to employee data, and no admin management features.

**4.1.3 IDFlow / Badgemaker**
Dedicated ID card software with hardware integration. These are powerful but expensive, require installation, and are overkill for small organizations.

**4.1.4 Google Forms + Sheets Automation**
Some organizations use Google Forms to collect employee data and generate cards via Apps Script. This approach lacks real-time preview, professional card design, and QR code integration.

### 4.2 Research on Related Technologies

**4.2.1 QR Code in Identification Systems**
QR codes have become a standard in identification systems due to their high data density and fast scanning capability. Studies show that embedding employee data (ID, name, role, expiry) in QR codes significantly speeds up verification processes in access control systems (ISO/IEC 18004:2015).

**4.2.2 localStorage for Client-Side State**
The Web Storage API (localStorage) provides a simple key-value store in the browser with ~5MB capacity. While not suitable for sensitive production data, it is widely used for prototyping and small-scale applications (MDN Web Docs, 2024).

**4.2.3 html2canvas for Client-Side Image Export**
html2canvas renders HTML elements to a canvas, enabling PNG export without server-side processing. It is widely used in web-to-image conversion scenarios (html2canvas documentation, v1.4.1).

**4.2.4 LowDB as a Lightweight Database**
LowDB is a small local JSON database powered by Lodash. It is suitable for prototypes, small tools, and applications where a full database server is unnecessary. It supports async read/write operations and is used in many Node.js CLI tools and small web apps.

### 4.3 Gap Analysis

| Feature | Existing Tools | SecureID |
|---------|---------------|----------|
| Real-time preview | Partial | Yes |
| QR code with employee data | No | Yes |
| Admin oversight panel | No | Yes |
| PNG download | Partial | Yes |
| No installation needed | Partial | Yes |
| Free & open source | No | Yes |
| History management | No | Yes |

---

## 5. MODULES DESCRIPTION

The SecureID system is divided into the following major modules:

### Module 1: Landing Portal (home.html)

The entry point of the application. Displays the SecureID branding with an animated background and provides navigation cards to:
- ID Generator (index.html)
- Admin Panel (admin.html)

Features an animated glitter sweep background, pulsing logo icon, and responsive card grid layout.

### Module 2: Authentication Module (index.html – Auth Section)

Handles user registration and login entirely on the client side using localStorage.

**Registration Sub-module:**
- Collects username (min 4 chars) and password (min 6 chars)
- Validates for duplicate usernames
- Stores user object with password and registeredAt timestamp in localStorage key `secureIdUsers`
- Does not auto-login after registration (security measure)

**Login Sub-module:**
- Validates credentials against localStorage store
- Records login timestamp in `secureIdLogins` array
- Sets `secureIdLoggedIn` flag in localStorage
- Handles legacy plain-string password format migration
- Password visibility toggle using Font Awesome eye icon

### Module 3: ID Card Generator Module (index.html – App Section)

The core feature of the application.

**Form Input Sub-module:**
- Full Name, Role, Department, Employee ID, Expiry Date
- Design Theme selector (Modern Gradient, Classic Blue, Corporate Dark)
- Photo file upload (JPG/PNG, FileReader API → base64)
- QR Code custom data input

**Live Preview Sub-module:**
- Listens to `input` events on all form fields
- Dynamically updates the preview card DOM in real time
- Applies theme-based background gradients
- Generates QR code using QRCode.js library
- Displays uploaded photo via FileReader base64 result

**Action Buttons Sub-module:**
- Save to History: stores card data in `secureIdHistory` (max 12 entries, deduplicates by empId)
- Download PNG: uses html2canvas at 3x scale for high resolution
- Clear Form: resets all inputs and preview to defaults

### Module 4: History Module (index.html – History Section)

- Displays up to 12 previously saved ID cards in a responsive grid
- Each history card shows employee name, ID, and timestamp
- Clicking a history card reloads all its data into the form and re-renders the preview

### Module 5: Admin Panel Module (admin.html)

Password-protected administrative interface.

**Authentication Sub-module:**
- Hardcoded password check (client-side)
- Shows/hides dashboard on correct password entry

**Registered Members Sub-module:**
- Reads `secureIdUsers` from localStorage
- Displays username and registration timestamp in a table
- Allows deletion of individual user records

**Login History Sub-module:**
- Reads `secureIdLogins` from localStorage
- Displays username and login timestamp
- Allows deletion of individual login records

**ID Card Creations Sub-module:**
- Reads `secureIdHistory` from localStorage
- Displays all card fields: EmpID, Name, Role, Department, Expiry, Created At, Theme
- Allows deletion of individual card records
- Shows total card count

### Module 6: Backend API Module (routes/id.routes.js)

Express.js router handling all server-side routes.

**POST /api/create:**
- Validates required fields (fullName, empId)
- Generates QR code data URL using the `qrcode` npm package
- Creates a new ID object with auto-generated timestamp ID
- Persists to LowDB JSON database
- Returns JSON response with the created ID object

**GET /dashboard:**
- Reads all IDs from LowDB
- Renders dashboard.ejs with IDs in reverse chronological order

**GET /create:**
- Renders the server-side create form (create.ejs)

**GET /documentation:**
- Renders the documentation page (documentation.ejs)

### Module 7: Server-Side Rendering Module (EJS Views)

- **create.ejs**: Form page with live preview powered by script.js
- **dashboard.ejs**: Lists all server-stored IDs with mini card previews
- **documentation.ejs**: Usage guide with sections on creating IDs, themes, photo URLs, QR codes
- **partials/header.ejs**: Shared HTML head with CSS links
- **partials/footer.ejs**: Closing body/html tags

---

## 6. SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

### 6.1 Purpose

This SRS document describes the functional and non-functional requirements of the SecureID Employee ID Card Generator and Management System.

### 6.2 Overall Description

**6.2.1 Product Perspective**
SecureID is a standalone web application with a Node.js backend and browser-based frontend. It does not integrate with external HR systems in its current version but is designed to be extensible.

**6.2.2 Product Functions**
- User account creation and authentication
- Employee ID card creation with live preview
- QR code generation and embedding
- Photo upload and display
- Card download as PNG
- Card history management
- Admin panel for organizational oversight
- Server-side card storage and dashboard

**6.2.3 User Classes**
| User Class | Description |
|-----------|-------------|
| End User | Registers, logs in, creates and downloads ID cards |
| Admin | Accesses admin panel to view/manage users, logins, and cards |
| Developer | Maintains and extends the codebase |

### 6.3 Functional Requirements

**FR-01: User Registration**
- The system shall allow new users to register with a unique username and password
- Username must be at least 4 characters
- Password must be at least 6 characters
- Duplicate usernames shall be rejected with an error message
- Registration timestamp shall be recorded

**FR-02: User Login**
- The system shall authenticate users against stored credentials
- Successful login shall record a login timestamp
- Failed login shall display an error message
- Session shall persist via localStorage flag

**FR-03: ID Card Creation**
- The system shall provide a form with fields: Full Name (required), Employee ID (required), Role, Department, Expiry Date, Theme, Photo, QR Data
- The system shall display a live preview card that updates on every input change
- The system shall support three visual themes

**FR-04: QR Code Generation**
- The system shall generate a QR code containing employee data
- QR code shall be embedded in the card preview
- Default QR data shall be the Employee ID if no custom data is provided

**FR-05: Photo Upload**
- The system shall accept JPG and PNG photo files
- Photo shall be displayed in the card preview using FileReader API

**FR-06: PNG Download**
- The system shall render the ID card to a PNG image at 3x resolution
- The file shall be named SecureID_{empId}.png

**FR-07: History Management**
- The system shall save up to 12 ID cards in history
- Duplicate Employee IDs shall replace the existing entry
- Users shall be able to reload a card from history

**FR-08: Admin Panel**
- The system shall require a password to access the admin panel
- Admin shall view registered users with registration timestamps
- Admin shall view login history with timestamps
- Admin shall view all created ID cards with full details
- Admin shall be able to delete any record

**FR-09: Server-Side API**
- POST /api/create shall validate input, generate QR, store in DB, and return JSON
- GET /dashboard shall render all stored IDs
- GET /documentation shall render usage guide

**FR-10: Logout**
- The system shall allow users to logout, clearing the session flag

### 6.4 Non-Functional Requirements

**NFR-01: Performance**
- Live preview shall update within 100ms of user input
- PNG generation shall complete within 3 seconds for standard cards
- API response time shall be under 500ms

**NFR-02: Usability**
- The interface shall be operable without any training
- All forms shall have clear labels and placeholder text
- Error messages shall be descriptive and actionable

**NFR-03: Compatibility**
- The system shall work on Chrome, Firefox, Edge, and Safari (latest versions)
- The layout shall be responsive for screen widths from 360px to 1920px

**NFR-04: Reliability**
- The JSON database shall be initialized automatically if missing
- The system shall handle missing photo URLs gracefully with a placeholder icon

**NFR-05: Maintainability**
- Routes shall be separated into a dedicated router file
- EJS partials shall be used for shared layout components
- CSS variables shall be used for theming

### 6.5 Hardware Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| Processor | 1 GHz single-core | 2 GHz dual-core |
| RAM | 512 MB | 1 GB |
| Storage | 100 MB | 500 MB |
| Network | 1 Mbps | 10 Mbps |

### 6.6 Software Requirements

| Software | Version | Purpose |
|---------|---------|---------|
| Node.js | v18+ | Backend runtime |
| npm | v9+ | Package manager |
| Express.js | v4.22+ | Web framework |
| EJS | v3.1+ | Template engine |
| LowDB | v7.0+ | JSON database |
| qrcode | v1.5+ | Server-side QR generation |
| nodemon | v3.1+ | Development auto-restart |
| Modern Browser | Latest | Client-side execution |

---

## 7. SYSTEM DESIGN

### 7.1 System Architecture

SecureID follows a hybrid architecture — a traditional client-server model for the backend API and server-rendered pages, combined with a client-side SPA-like experience for the ID generator.

```
+---------------------------+          +-----------------------------+
|        CLIENT BROWSER     |          |        NODE.JS SERVER       |
|                           |          |                             |
|  home.html (Portal)       |          |  app.js (Express App)       |
|  index.html (Generator)   | <------> |  routes/id.routes.js        |
|  admin.html (Admin Panel) |  HTTP    |  views/ (EJS Templates)     |
|                           |          |  data/ids.json (LowDB)      |
|  localStorage             |          |                             |
|  (users, logins, history) |          |  qrcode (npm)               |
+---------------------------+          +-----------------------------+
```

### 7.2 Component Diagram

```
SecureID Application
|
+-- Frontend (Static HTML/JS/CSS)
|   +-- home.html          [Landing Page]
|   +-- index.html         [Auth + ID Generator + History]
|   +-- admin.html         [Admin Panel]
|
+-- Backend (Node.js / Express)
|   +-- app.js             [Server Entry Point]
|   +-- routes/
|   |   +-- id.routes.js   [API + Page Routes]
|   +-- views/
|   |   +-- create.ejs     [Create Form View]
|   |   +-- dashboard.ejs  [Dashboard View]
|   |   +-- documentation.ejs [Docs View]
|   |   +-- partials/
|   |       +-- header.ejs
|   |       +-- footer.ejs
|   +-- data/
|       +-- ids.json       [Persistent JSON Store]
|
+-- External Libraries
    +-- Font Awesome 6.5   [Icons]
    +-- QRCode.js          [Client QR Generation]
    +-- html2canvas 1.4    [PNG Export]
    +-- qrcode (npm)       [Server QR Generation]
```

### 7.3 Data Flow Diagram

**Level 0 – Context Diagram:**
```
[User] ----(register/login/create card)----> [SecureID System] ----(store ID)----> [JSON DB]
[Admin] ---(view/delete records)-----------> [SecureID System] <---(read data)---- [JSON DB]
```

**Level 1 – ID Card Creation Flow:**
```
User fills form
      |
      v
Live Preview renders (QRCode.js + DOM update)
      |
      v
User clicks "Save to History"
      |
      +---> localStorage.secureIdHistory updated
      |
User clicks "Download PNG"
      |
      +---> html2canvas captures #previewCard
      |
      +---> PNG file downloaded to browser
      |
User clicks "Generate ID Card" (EJS route)
      |
      v
POST /api/create
      |
      v
Express validates (fullName + empId required)
      |
      v
qrcode.toDataURL() generates QR
      |
      v
New ID object created with timestamp
      |
      v
LowDB writes to data/ids.json
      |
      v
JSON response { success: true, id: {...} }
```

### 7.4 Database Design

LowDB uses a flat JSON structure. The schema for `data/ids.json`:

```json
{
  "ids": [
    {
      "id": "1714000000000",
      "fullName": "Sarah Connor",
      "role": "Systems Engineer",
      "department": "IT Security",
      "empId": "EMP-9821",
      "expiry": "2027-12-31",
      "theme": "modern-gradient",
      "photoUrl": "https://example.com/photo.jpg",
      "createdAt": "2026-04-23T10:30:00.000Z",
      "qrCodeDataUrl": "data:image/png;base64,..."
    }
  ]
}
```

**localStorage Schema (Client-side):**

```
secureIdUsers: {
  "EMP-9821": {
    "password": "pass123",
    "registeredAt": "2026-04-23T10:00:00.000Z"
  }
}

secureIdLogins: [
  { "username": "EMP-9821", "loggedAt": "2026-04-23T10:05:00.000Z" }
]

secureIdHistory: [
  {
    "name": "Sarah Connor",
    "empId": "EMP-9821",
    "role": "Systems Engineer",
    "dept": "IT Security",
    "expiry": "31-12-2027",
    "theme": "modern",
    "timestamp": "23 Apr 2026, 10:30 AM"
  }
]

secureIdLoggedIn: "true"
```

### 7.5 UI Flow Diagram

```
home.html (Portal)
    |
    +---> index.html
    |         |
    |         +---> Register Screen
    |         |         |
    |         |         +---> Login Screen
    |         |                   |
    |         |                   +---> App (ID Generator)
    |         |                             |
    |         |                             +---> Save History
    |         |                             +---> Download PNG
    |         |                             +---> Logout
    |
    +---> admin.html
              |
              +---> Password Screen
                        |
                        +---> Admin Dashboard
                                  |
                                  +---> Users Table
                                  +---> Login History Table
                                  +---> ID Cards Table
```

---

## 8. SNAPSHOTS (SCREEN DESCRIPTIONS)

### Screen 1: Landing Portal (home.html)

The landing page serves as the main entry point to the SecureID system. It features a deep dark navy background (#0a0f1c) with an animated diagonal glitter sweep effect that creates a premium, enterprise feel. At the center of the screen is a large shield icon (Font Awesome fa-shield-halved) in blue, pulsing with a glow animation that alternates between 20px and 40px blur radius every 3 seconds.

The title "SecureID Portal" is displayed in a large gradient text (white to blue) at 3.5rem font size. Below it, a muted tagline reads: "Enterprise-grade identification management and generation system."

Two navigation cards are displayed in a responsive grid:
- **ID Generator Card**: Shows a blue id-card-clip icon, title "ID Generator", and description about creating and downloading professional employee ID cards. On hover, the card lifts 10px upward with a blue border glow.
- **Admin Panel Card**: Shows a user-gear icon, title "Admin Panel", and description about managing members and viewing logs.

A footer note at the bottom reads: "© 2026 SecureID Systems. Authorized Access Only."

---

### Screen 2: Registration Screen (index.html – Register)

Displayed as a full-screen overlay on a dark background. A centered card (max-width 460px) contains:
- A large shield icon at the top
- Title: "Create Account"
- Subtitle: "Join SecureID for secure ID generation"
- Username/Employee ID input field (placeholder: "e.g. EMP-9821")
- Password input with a toggle eye icon to show/hide password
- Green "Register" button
- Error message area (hidden by default, shown in red on validation failure)
- A link at the bottom: "Already have an account? Login here"

Validation errors shown include: empty fields, username too short (< 4 chars), password too short (< 6 chars), and duplicate username.

---

### Screen 3: Login Screen (index.html – Login)

Similar layout to the registration screen:
- Title: "Login to SecureID"
- Subtitle: "Access your ID card dashboard"
- Username and Password fields with eye toggle
- Blue "Login" button
- Error message for incorrect credentials
- Link: "New user? Register here"

---

### Screen 4: ID Card Generator – Main App (index.html – App)

After successful login, the full application is revealed. The layout uses a two-column CSS Grid (form on left, live preview card on right).

**Header Bar:**
- Left: SecureID logo with shield icon
- Right: Red "Logout" button

**Left Panel – Form:**
- Section title: "Create New ID"
- A 2-column form grid containing:
  - Full Name input
  - Role / Job Title input
  - Department input
  - Employee ID input
  - Expiry Date (date picker)
  - Design Theme dropdown (Modern Gradient / Classic Blue / Corporate Dark)
  - Full-width photo file upload (JPG/PNG)
  - Full-width QR Code Data input (optional)
- Three action buttons: Save to History (green), Download PNG (blue), Clear Form (red)

**Right Panel – Live Preview Card:**
The ID card preview updates in real time. It shows:
- Card header with "SECUREID" logo and shield icon
- Employee photo (or placeholder user icon if no photo)
- Employee name (large, bold)
- Role/Job Title
- Details grid: Department, Employee ID, Expiry Date
- QR code box (white background, 110x110px)
- Footer: "AUTHORIZED PERSONNEL"

The card background changes based on theme selection:
- Modern Gradient: deep blue gradient (135deg, #1e3a8a to #1e40af)
- Classic Blue: solid #1e40af
- Corporate Dark: dark #111827

---

### Screen 5: Saved IDs History Section (index.html – History)

Below the main two-column layout, a full-width history section displays previously saved cards in a responsive grid (auto-fill, min 220px per card). Each history card shows:
- A preview area with the employee name and ID in bold
- The timestamp of when it was saved
- Clicking any card reloads all its data into the form

If no cards are saved, a centered message reads: "No saved IDs yet"

---

### Screen 6: Admin Panel – Password Screen (admin.html)

A centered authentication box on a dark background:
- SecureID Admin logo with shield icon and pulsing glow animation
- Title: "Admin Access"
- Subtitle: "Enter admin password to continue"
- Password input field
- "Login to Admin Panel" button
- Error message: "Incorrect password. Try again." (shown on wrong password)

---

### Screen 7: Admin Panel – Dashboard (admin.html)

After correct password entry, the full admin dashboard is revealed with three data sections:

**Section 1 – Registered Members:**
- Summary: "Total Registered: N"
- Table with columns: Username/Employee ID | Registration Time | Action (Delete button)
- If empty: "No registered users yet"

**Section 2 – Login History:**
- Table with columns: Username | Login Time | Action (Delete button)
- If empty: "No login records yet"

**Section 3 – ID Card Creations:**
- Summary: "Total ID Cards Created: N"
- Table with columns: Employee ID | Full Name | Role | Department | Expiry Date | Created At | Theme | Action (Delete button)
- If empty: "No ID cards created yet"

A "Refresh Data" button at the bottom reloads all data from localStorage.

---

### Screen 8: Server-Side Dashboard (/dashboard route)

Rendered by Express using dashboard.ejs. Shows all IDs stored in the JSON database:
- Navigation bar: Dashboard | Create New ID | Documentation
- Title: "Dashboard"
- Subtitle: "Overview of all generated employee IDs (N total)"
- Each ID displayed as a mini card with photo, name, role, department, employee ID, expiry, and QR code
- If no IDs: centered empty state with a link to create the first ID

---

### Screen 9: Server-Side Create Form (/create route)

Rendered by Express using create.ejs:
- Navigation bar: Dashboard | Create New ID | Documentation
- Form fields: Full Name, Role, Department, Employee ID, Expiry Date, Theme, Photo URL
- Live preview card on the right (powered by backend/script.js)
- "Generate ID Card" submit button

---

### Screen 10: Documentation Page (/documentation route)

Rendered by Express using documentation.ejs:
- Navigation bar
- Four sections: Creating a New ID, Design Themes, Photo URL guidance, QR Code explanation
- A help box at the bottom listing potential future features

---

## 9. IMPLEMENTATION

### 9.1 Development Environment Setup

To run the project locally:
1. Navigate to the backend folder
2. Run npm install to install all dependencies
3. Run npm run dev to start the development server with nodemon
4. Open http://localhost:3000 in a browser

### 9.2 Backend Implementation

**9.2.1 Server Initialization (app.js)**

The Express server is initialized with the following middleware stack:
- express.urlencoded and express.json for body parsing
- express.static for serving public assets
- EJS set as the view engine pointing to backend/views
- LowDB initialized asynchronously at startup, creating data/ids.json if absent
- All routes delegated to routes/id.routes.js
- A catch-all 404 handler for unmatched routes
- Server listens on process.env.PORT or 3000

**9.2.2 Route Implementation (id.routes.js)**

A separate Express Router is used for clean separation of concerns. The POST /api/create endpoint:
1. Destructures required and optional fields from req.body
2. Returns 400 if fullName or empId is missing
3. Constructs a QR data string with employee details
4. Calls qrcode.toDataURL() asynchronously to generate a base64 PNG
5. Constructs the ID object with Date.now().toString() as unique ID
6. Pushes to db.data.ids and calls db.write()
7. Returns JSON response with success flag and the new ID object

**9.2.3 EJS Templating**

EJS partials (header.ejs, footer.ejs) are included in each view. The title variable is passed from each route and rendered in the title tag. The dashboard view iterates over the ids array and renders mini card HTML for each entry.

### 9.3 Frontend Implementation

**9.3.1 Authentication Flow**

On page load, the script checks localStorage.getItem('secureIdLoggedIn'). If 'true', it hides both auth screens and shows the app directly. Registration stores user data with password and registeredAt timestamp. Login validates credentials, records the login event, sets the session flag, and initializes the app.

**9.3.2 Live Preview System**

Event listeners are attached to all form inputs. renderPreview() reads all field values, updates DOM text nodes, applies theme background gradient, and regenerates the QR code by clearing the container and calling new QRCode().

**9.3.3 Photo Upload**

The file input change event uses FileReader API to read the selected image as a base64 data URL, then creates an img element and injects it into the photo area of the preview card.

**9.3.4 PNG Download**

html2canvas captures the preview card at 3x scale for print-quality output, converts it to a PNG data URL, and triggers a browser download with filename SecureID_{empId}.png.

**9.3.5 Admin Panel**

The admin panel reads all three localStorage keys on load and populates three separate tables. Delete operations use splice() for arrays and delete operator for object keys, then re-save to localStorage and refresh the UI.

### 9.4 Styling Implementation

CSS custom properties (variables) are used throughout for consistent theming. The animated background uses a pseudo-element with a linear gradient animated via keyframes. Responsive layout uses CSS Grid with auto-fit and minmax() for the history grid, and a media query at 980px to collapse the two-column layout to single column.

---

## 10. CODING

### 10.1 Backend – Server Entry Point (app.js)

    const express = require('express');
    const path = require('path');
    const { Low } = require('lowdb');
    const { JSONFile } = require('lowdb/node');

    const app = express();
    const port = process.env.PORT || 3000;

    const dbFile = path.join(__dirname, 'data/ids.json');
    const adapter = new JSONFile(dbFile);
    const db = new Low(adapter);

    (async () => {
      await db.read();
      db.data ||= { ids: [] };
      await db.write();
    })();

    app.set('view engine', 'ejs');
    app.set('views', path.join(__dirname, 'views'));
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'public')));

    const idRoutes = require('./routes/id.routes');
    app.use('/', idRoutes);

    app.use((req, res) => res.status(404).send('Page not found'));

    app.listen(port, () => {
      console.log('SecureID running on http://localhost:' + port);
    });

**Explanation:** The server uses LowDB with a JSONFile adapter for persistence. The database is initialized asynchronously using the IIFE pattern. Middleware is stacked in order: body parsers first, then static files, then routes.

---

### 10.2 Backend – API Route (id.routes.js)

    router.post('/api/create', async (req, res) => {
      const { fullName, role, department, empId, expiry,
              theme = 'modern-gradient', photoUrl = '' } = req.body;

      if (!fullName || !empId) {
        return res.status(400).json({ error: 'Full Name and Employee ID are required' });
      }

      const qrData = 'ID:' + empId + '|NAME:' + fullName + '|ROLE:' + (role||'') + '|EXP:' + (expiry||'');
      const qrCodeDataUrl = await qrcode.toDataURL(qrData, { width: 220 });

      const newId = {
        id: Date.now().toString(),
        fullName, role: role || '-', department: department || '-',
        empId, expiry: expiry || '-', theme, photoUrl,
        createdAt: new Date().toISOString(),
        qrCodeDataUrl
      };

      db.data.ids.push(newId);
      await db.write();
      res.json({ success: true, id: newId });
    });

**Explanation:** The route uses async/await for QR generation and DB write. Default values are applied using destructuring defaults. The ID uses Date.now() as a simple unique identifier.

---

### 10.3 Frontend – User Registration (index.html)

    document.getElementById('registerForm').addEventListener('submit', e => {
      e.preventDefault();
      const username = document.getElementById('regUsername').value.trim();
      const password = document.getElementById('regPassword').value.trim();

      if (username.length < 4) { showError('regError', 'Username must be at least 4 characters'); return; }
      if (password.length < 6) { showError('regError', 'Password must be at least 6 characters'); return; }

      let users = JSON.parse(localStorage.getItem('secureIdUsers') || '{}');
      if (users[username]) { showError('regError', 'Username already exists'); return; }

      users[username] = { password, registeredAt: new Date().toISOString() };
      localStorage.setItem('secureIdUsers', JSON.stringify(users));
      alert('Registration successful! Please log in.');
      showLogin();
    });

**Explanation:** Registration validates input length, checks for duplicate usernames, stores the user object in localStorage, and redirects to the login screen without auto-logging in.

---

### 10.4 Frontend – Live Preview Renderer (index.html)

    function renderPreview() {
      const data = {
        name:  document.getElementById('fullName').value.trim() || 'Full Name',
        role:  document.getElementById('role').value.trim()     || 'Role / Job Title',
        dept:  document.getElementById('department').value.trim() || '-',
        empId: document.getElementById('empId').value.trim()    || 'EMP-XXXX',
        expiry: document.getElementById('expiry').value
                  ? document.getElementById('expiry').value.split('-').reverse().join('-')
                  : 'dd-mm-yyyy',
        theme: document.getElementById('theme').value,
        qrText: document.getElementById('qrData').value.trim()
                || document.getElementById('empId').value.trim() || 'EMP-XXXX'
      };

      document.getElementById('displayName').textContent   = data.name;
      document.getElementById('displayRole').textContent   = data.role;
      document.getElementById('displayDept').textContent   = data.dept;
      document.getElementById('displayId').textContent     = data.empId;
      document.getElementById('displayExpiry').textContent = data.expiry;

      const card = document.getElementById('previewCard');
      card.style.background =
        data.theme === 'modern'  ? 'linear-gradient(135deg, #1e3a8a, #1e40af)' :
        data.theme === 'classic' ? '#1e40af' : '#111827';

      document.getElementById('qrContainer').innerHTML = '';
      new QRCode(document.getElementById('qrContainer'), {
        text: data.qrText, width: 98, height: 98,
        colorDark: '#000000', colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });
    }

**Explanation:** The function reads all form values with fallback defaults, updates each display element, applies the theme gradient, and regenerates the QR code. The expiry date is reformatted from YYYY-MM-DD to DD-MM-YYYY for display.

---

### 10.5 Frontend – Save to History (index.html)

    function saveToHistory() {
      const data = renderPreview();
      if (!data.empId || data.empId === 'EMP-XXXX') {
        alert('Please enter at least Employee ID'); return;
      }
      let history = JSON.parse(localStorage.getItem('secureIdHistory') || '[]');
      history = history.filter(item => item.empId !== data.empId);
      history.unshift({ ...data, timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) });
      if (history.length > 12) history.length = 12;
      localStorage.setItem('secureIdHistory', JSON.stringify(history));
      loadHistory();
      alert('Saved to history!');
    }

**Explanation:** Deduplication is done by filtering out any existing entry with the same empId before unshifting the new entry. The array is capped at 12 entries by truncating with length assignment.

---

### 10.6 Frontend – PNG Download (index.html)

    function downloadPNG() {
      const card = document.getElementById('previewCard');
      const empId = document.getElementById('empId').value.trim() || 'card';
      html2canvas(card, { scale: 3, useCORS: true }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'SecureID_' + empId + '.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }

**Explanation:** html2canvas renders the DOM element to a canvas at 3x device pixel ratio for high-resolution output. useCORS: true allows cross-origin images to be included. The canvas is converted to a PNG data URL and downloaded via a programmatically clicked anchor element.

---

### 10.7 Admin Panel – Data Loader (admin.html)

    function loadAdminData() {
      const users = JSON.parse(localStorage.getItem('secureIdUsers') || '{}');
      document.getElementById('userCount').textContent = Object.keys(users).length;
      const usersBody = document.querySelector('#usersTable tbody');
      usersBody.innerHTML = '';
      Object.entries(users).forEach(([username, info]) => {
        const row = document.createElement('tr');
        row.innerHTML =
          '<td>' + username + '</td>' +
          '<td class="time">' + formatDateTime(info.registeredAt) + '</td>' +
          '<td><button class="btn-delete" onclick="deleteUser(''' + username + ''')">Delete</button></td>';
        usersBody.appendChild(row);
      });
    }

    function deleteUser(username) {
      if (!confirm('Delete user "' + username + '" permanently?')) return;
      let users = JSON.parse(localStorage.getItem('secureIdUsers') || '{}');
      delete users[username];
      localStorage.setItem('secureIdUsers', JSON.stringify(users));
      loadAdminData();
    }

**Explanation:** The admin panel reads directly from localStorage and builds table rows dynamically. The delete function uses the JavaScript delete operator to remove the key from the users object, then re-serializes and saves it.

---

### 10.8 EJS Dashboard Template (dashboard.ejs – key section)

    <% if (ids.length === 0) { %>
      <div style="text-align:center; padding: 60px 0;">
        <p>No IDs created yet.</p>
        <a href="/create">Create your first ID</a>
      </div>
    <% } else { %>
      <div class="id-list">
        <% ids.forEach(id => { %>
          <div class="id-card-mini theme-<%= id.theme %>">
            <div class="card-header">
              <div class="logo">SECUREID</div>
              <small>Created: <%= new Date(id.createdAt).toLocaleDateString() %></small>
            </div>
            <div class="name"><%= id.fullName %></div>
            <div class="role"><%= id.role %></div>
          </div>
        <% }) %>
      </div>
    <% } %>

**Explanation:** EJS uses scriptlet tags for control flow. The forEach loop iterates over the ids array passed from the route. The theme class is dynamically applied using the id.theme value for CSS-based styling.

---

## 11. CONCLUSION

SecureID successfully demonstrates the development of a full-stack web application for employee ID card generation and management using modern, lightweight technologies. The system achieves all its primary objectives:

- A clean, intuitive interface allows users to create professional ID cards in under a minute
- Real-time live preview eliminates guesswork during card creation
- QR code embedding adds a layer of verifiability to each card
- Photo upload and multiple design themes provide customization flexibility
- PNG download at 3x resolution ensures print-ready output
- The history system allows quick retrieval and re-editing of past cards
- The admin panel provides organizational oversight without requiring a separate backend admin system
- The server-side API and LowDB integration demonstrate persistent data storage with minimal infrastructure

The project effectively showcases the integration of frontend and backend technologies in a cohesive application. The use of EJS for server-side rendering alongside a client-side SPA-like experience demonstrates a hybrid architecture that balances simplicity with functionality.

From a technical standpoint, the project highlights important concepts including:
- RESTful API design with Express.js
- Asynchronous JavaScript (async/await) for database and QR operations
- DOM manipulation and event-driven programming
- Browser APIs (FileReader, localStorage, html2canvas)
- CSS custom properties and responsive grid layouts
- Template engine usage with EJS partials

The system is production-ready for small to medium organizations with minor security hardening. It serves as a strong foundation for a more robust enterprise-grade identification management system.

---

## 12. FUTURE ENHANCEMENTS

### 12.1 Security Improvements

- **Server-side Authentication**: Replace localStorage-based auth with JWT (JSON Web Tokens) or session-based authentication using express-session and bcrypt for password hashing
- **Admin Password Security**: Move admin credentials to environment variables (.env) and validate server-side instead of client-side
- **Input Sanitization**: Add server-side validation and sanitization using libraries like express-validator to prevent XSS and injection attacks
- **HTTPS Enforcement**: Deploy with SSL/TLS certificate for encrypted data transmission

### 12.2 Database Upgrade

- **PostgreSQL / MongoDB Integration**: Replace LowDB with a production-grade database for scalability, concurrent access, and better query capabilities
- **Database Migrations**: Implement schema versioning for safe database updates
- **Backup & Recovery**: Automated database backup system

### 12.3 Feature Enhancements

- **PDF Export**: Server-side PDF generation using Puppeteer or PDFKit for multi-card batch printing
- **Batch ID Generation**: Upload a CSV/Excel file to generate multiple ID cards at once
- **Card Templates**: More design themes including corporate, university, hospital, and event badge styles
- **Barcode Support**: Add barcode (Code 128 / Code 39) as an alternative to QR codes
- **Card Expiry Alerts**: Email notifications when ID cards are approaching expiry
- **Search and Filter**: Search IDs by name, department, or employee ID in the dashboard
- **Pagination**: Paginate the dashboard for large datasets

### 12.4 Infrastructure Improvements

- **Cloud Storage**: Store uploaded photos in AWS S3 or Cloudinary instead of base64 in localStorage
- **Docker Containerization**: Package the application in a Docker container for easy deployment
- **CI/CD Pipeline**: Automated testing and deployment using GitHub Actions
- **Environment Configuration**: Proper .env file management with dotenv for all configurable values

### 12.5 User Experience Improvements

- **Dark/Light Mode Toggle**: Allow users to switch between dark and light themes
- **Card Preview Zoom**: Zoom in/out on the preview card
- **Drag-and-Drop Photo Upload**: More intuitive photo upload experience
- **Multi-language Support**: Internationalization (i18n) for non-English organizations
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Progressive Web App (PWA)**: Service worker for offline capability and installability

### 12.6 Reporting & Analytics

- **Dashboard Analytics**: Charts showing ID creation trends over time
- **Export Reports**: Export user and card data as CSV or Excel
- **Audit Logs**: Detailed server-side audit trail for all admin actions

---

## 13. BIBLIOGRAPHY

1. **Node.js Documentation** – Official Node.js API Reference.
   https://nodejs.org/en/docs

2. **Express.js Documentation** – Fast, unopinionated, minimalist web framework for Node.js.
   https://expressjs.com/en/4x/api.html

3. **EJS (Embedded JavaScript Templates)** – Simple templating language for Node.js.
   https://ejs.co/#docs

4. **LowDB Documentation** – Small local JSON database for Node.js.
   https://github.com/typicode/lowdb

5. **qrcode npm Package** – QR code generator for Node.js and browser.
   https://www.npmjs.com/package/qrcode

6. **QRCode.js** – Cross-browser QRCode generator for JavaScript.
   https://github.com/davidshimjs/qrcodejs

7. **html2canvas** – Screenshots with JavaScript.
   https://html2canvas.hertzen.com/documentation

8. **Font Awesome 6** – Icon library and toolkit.
   https://fontawesome.com/docs/web/

9. **MDN Web Docs – Web Storage API** – localStorage and sessionStorage reference.
   https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

10. **MDN Web Docs – FileReader API** – Reading file contents in the browser.
    https://developer.mozilla.org/en-US/docs/Web/API/FileReader

11. **MDN Web Docs – CSS Custom Properties** – Using CSS variables for theming.
    https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties

12. **MDN Web Docs – CSS Grid Layout** – Responsive grid-based layouts.
    https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout

13. **ISO/IEC 18004:2015** – Information technology – Automatic identification and data capture techniques – QR Code bar code symbology specification.
    https://www.iso.org/standard/62021.html

14. **Nodemon Documentation** – Utility that monitors for changes and automatically restarts Node.js server.
    https://nodemon.io/

15. **npm Documentation** – Node Package Manager official documentation.
    https://docs.npmjs.com/

16. **W3Schools – HTML5 Reference** – HTML5 elements and attributes reference.
    https://www.w3schools.com/html/

17. **CSS-Tricks – A Complete Guide to Grid** – Comprehensive CSS Grid reference.
    https://css-tricks.com/snippets/css/complete-guide-grid/

18. **Eloquent JavaScript, 3rd Edition** – Marijn Haverbeke. No Starch Press, 2018.
    https://eloquentjavascript.net/

19. **Node.js Design Patterns, 3rd Edition** – Mario Casciaro, Luciano Mammino. Packt Publishing, 2020.

20. **REST API Design Rulebook** – Mark Masse. O'Reilly Media, 2011.

---

*End of Project Report*

**SecureID – Employee ID Card Generator & Management System**
*Full-Stack Web Application | Node.js | Express.js | HTML5 | CSS3 | JavaScript | LowDB | EJS*
*© 2026 SecureID Systems*
