# NIRBHAY API

All endpoints are educational demo endpoints. They do not initiate bank transfers or UPI transactions.

## `POST /api/analyze`

Runs the transparent rule-based payment safety analysis.

Request:

```json
{
  "mode": "approve",
  "name": "Unknown Refund Desk",
  "handle": "refund-help@paytm",
  "amount": 5000,
  "description": "Urgent refund approval",
  "reason": "Receive a refund immediately",
  "paymentType": "collect request"
}
```

Response:

```json
{
  "riskCategory": "HIGH",
  "riskScore": 85,
  "signals": [],
  "explanation": "Multiple high-risk or pressure indicators were found.",
  "recommendedNextSteps": [],
  "analysisTimestamp": "2026-12-02T00:00:00.000Z",
  "disclaimer": "Illustrative rule-based demo analysis; it is not fraud verification."
}
```

Validation failures return HTTP `400` with an `issues` array.

## `GET /api/transactions`

Returns persisted demo transactions for the configured local demo owner.

## `POST /api/transactions`

Creates a persistent demo transaction.

```json
{
  "counterpartName": "Meera Sharma",
  "counterpartIdentifier": "meera@okaxis",
  "amount": 850,
  "direction": "outgoing",
  "transactionType": "Outgoing transfer",
  "status": "COMPLETED",
  "riskLevel": "LOW",
  "analysis": {}
}
```

Returns HTTP `201` with the created transaction.

## Authentication status

The current routes are demo routes and do not yet authenticate users. The Supabase migration defines per-user ownership and RLS policies, but Supabase credentials and server auth integration are not configured. Do not deploy the demo transaction routes as a shared public service with sensitive data. Configure and integrate Supabase before using real profile or user records.
