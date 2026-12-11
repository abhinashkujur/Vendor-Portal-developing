# OMVERRO Procurement Portal — Buyer-only build

This project keeps the original first ZIP's application structure, UI5 configuration,
login/registration implementation, API client, JWT session storage, and backend API
contract. The Buyer dashboard pages and stylesheet from the second ZIP are added under
`webapp/buyer/`.

## Run

1. Start the existing Spring Boot backend and database as before.
2. From this project folder run `npm install`.
3. Run the same UI5 script configured in `package.json` (for example `npm start`).

## Buyer-only access

The frontend routes a session to the Buyer dashboard only when the backend returns
the `BUYER` role. Vendor-only and Admin-only sessions are not admitted by this build.
The registration request remains unchanged and does not send a user-selected role.

**Backend requirement:** the Spring Boot registration service must assign `BUYER`
on the server and must not accept a client-supplied role. Enforce this in the backend
and database constraints as well; frontend checks alone are not a security boundary.

The original API base URL (`/api/v1`) and authentication endpoints/payloads are retained.
