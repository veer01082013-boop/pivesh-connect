# PiVeSh AI — backend integration plan

## Current state
- The PiVeSh AI screen is part of the PiVeSh Connect frontend.
- The current responses are sample/demo responses only.
- The demo conversation is saved in the current browser on the current device using localStorage.
- No phone account, cloud conversation history, or live AI model is connected yet.

## Secure production design
1. Finish phone-number OTP authentication and create a verified user session.
2. Send the signed-in user's access token with each AI request.
3. Validate that token on the server against the PiVeSh Connect authentication project. Never trust a user ID supplied only in the request body.
4. Enforce per-user rate limits, request-size limits, and usage limits on the server.
5. Store the model API key only as a server-side secret. Never place it in app.js, HTML, CSS, a public repository, or a mobile app bundle.
6. The server calls the model API and returns only the assistant's text to the app.
7. Store conversation history in the database with access policies so each user can read only their own conversations.

## Proposed request contract
POST /api/ai
Authorization: Bearer <verified-user-session>
Content-Type: application/json

{
  "messages": [
    {"role": "user", "content": "Explain photosynthesis simply."}
  ]
}

The server must validate message roles and lengths, authenticate the session, apply usage limits, and only then call the configured AI provider.

## Not yet enabled
The production endpoint is intentionally not wired into the public frontend yet. The app does not have verified account authentication, provider credentials, server-side usage controls, or database policies. Exposing an unauthenticated paid AI endpoint would risk abuse and unexpected charges.

## Next required setup
- Choose and configure the authentication/database project.
- Configure the AI provider and its billing/usage limits.
- Add server-side secrets in the hosting provider's secret settings.
- Implement and test the authenticated endpoint before enabling it in the app.

Never send an API key or password in chat or commit one to GitHub.
