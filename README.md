# Request Header Parser Microservice (freeCodeCamp)

Endpoint:
- `GET /api/whoami` → returns:
```json
{ "ipaddress": "...", "language": "...", "software": "..." }
```

Where:
- `ipaddress` is taken from `x-forwarded-for` or the socket address
- `language` is from the `Accept-Language` header
- `software` is from the `User-Agent` header

## Run locally
```bash
npm install
npm start   # http://localhost:3000/api/whoami
```

## Deploy (Render)
1. Push this folder to a new GitHub repo.
2. Create a **Web Service** on Render from your repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Use the live URL as the freeCodeCamp "Solution Link".
6. Use your GitHub repo URL as the "Source Code Link".
