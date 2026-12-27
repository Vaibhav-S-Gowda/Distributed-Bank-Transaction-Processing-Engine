<div align="center">

<img src="./assets/banner.svg" alt="Backend Ledger Banner" width="100%" />

<br />
<br />

![Node.js](https://img.shields.io/badge/Node.js-Runtime-0f172a?style=flat-square&logo=nodedotjs&logoColor=38bdf8)
![Express](https://img.shields.io/badge/Express-5.2-0f172a?style=flat-square&logo=express&logoColor=e2e8f0)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-0f172a?style=flat-square&logo=mongodb&logoColor=38bdf8)
![JWT](https://img.shields.io/badge/Auth-JWT_%2B_Blacklist-0f172a?style=flat-square&logo=jsonwebtokens&logoColor=818cf8)
![Nodemailer](https://img.shields.io/badge/Email-OAuth2_Gmail-0f172a?style=flat-square&logo=gmail&logoColor=e2e8f0)

</div>

<br />

**Backend Ledger** is a distributed bank transaction processing engine built with **Node.js**, **Express**, and **MongoDB**. It models core banking guarantees: atomic transfers via MongoDB sessions, idempotency keys against duplicate charges, and an immutable double-entry ledger.

---

## Core Architecture

Every account balance is **derived from the ledger** via MongoDB aggregation rather than stored as a mutable number. Ledger entries are protected by Mongoose pre-hooks that reject updates and deletions.

```mermaid
flowchart LR
    A["Request"] --> B["Validate Accounts & Status"]
    B --> C["Check Idempotency Key"]
    C --> D["Derive Balance via Ledger"]
    D --> E["Start MongoDB Session"]
    E --> F["Create Transaction (PENDING)"]
    F --> G["Write DEBIT & CREDIT Entries"]
    G --> H["Mark COMPLETED & Commit"]
    H --> I["Send Email Notification"]
```

---

## Key Capabilities

| Module | Capability |
| :--- | :--- |
| **Authentication** | Registration, login, and logout with `bcryptjs` hashing, JWT cookies, and a TTL-indexed token blacklist (3 days) |
| **Accounts** | Status-gated accounts (`ACTIVE`, `FROZEN`, `CLOSED`) with real-time `getBalance()` ledger aggregation |
| **Transactions** | Atomic multi-step transfers with unique `idempotencyKey` handling and initial funds seeding |
| **Ledger** | Append-only double-entry schema (`DEBIT` / `CREDIT`) with immutability guards on write/delete hooks |
| **Notifications** | OAuth2 Gmail delivery via Nodemailer for registration, completed transfers, and failures |

---

## Project Structure

```text
.
├── assets/
│   └── banner.svg
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── transaction.controller.js
│   ├── models/
│   │   ├── account.model.js
│   │   ├── blackList.model.js
│   │   ├── ledger.model.js
│   │   ├── transaction.model.js
│   │   └── user.model.js
│   ├── routes/
│   │   └── auth.route.js
│   ├── services/
│   │   └── email.service.js
│   └── app.js
├── index.js
└── server.js
```

---

## Quick Start

**1. Install dependencies**

```bash
npm install
```

**2. Configure environment**

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail_address
CLIENT_ID=your_google_oauth_client_id
CLIENT_SECRET=your_google_oauth_client_secret
REFRESH_TOKEN=your_google_oauth_refresh_token
```

**3. Run the server**

```bash
npm run dev     # Development (nodemon)
npm start       # Production
```

---

## Endpoints

| Method | Path | Status |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Mounted in `auth.route.js` |
| `POST` | `/api/auth/login` | Controller ready (`auth.controller.js`) |
| `POST` | `/api/auth/logout` | Controller ready (`auth.controller.js`) |
| `POST` | Transfer & Initial Funds | Controllers ready (`transaction.controller.js`) |

---

<div align="center">

<sub>Built by Vaibhav S Gowda | Node.js, Express, MongoDB</sub>

</div>
