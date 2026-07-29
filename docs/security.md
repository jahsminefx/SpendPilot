# SpendPilot Security Architecture

## Security Layers

1. **Authentication:** JWT Access Tokens (short-lived 15 mins) + HttpOnly Secure Refresh Tokens (7 days).
2. **Password Security:** Argon2 / bcrypt hashing with minimum salt rounds of 12.
3. **Tenant Isolation:** Enforced at Express middleware level (`req.organizationId`) and injected into all Prisma database calls.
4. **File Storage:** Uploaded files stored with SHA-256 integrity hash. Signed temporary URLs used for retrieval.
5. **CSRF & Security Headers:** Enforced via Helmet.js, CORS whitelisting, and strict Content Security Policy.
