# Lead Intake Example (n8n + PostgreSQL)

A small example workflow: a contact form sends a lead, the data is cleaned and
checked, and new leads are saved to PostgreSQL without duplicates.
All names and data in this repo are made up.

## How it works

1. **Webhook node** receives the form submission (`name`, `email`, `phone`, `message`).
2. **Code node** (`intake.js`) cleans the text, validates the email and phone,
   and marks each lead `valid` or `invalid`.
3. **IF node** sends invalid leads to an error branch (for example an alert email).
4. **Postgres node** runs the insert from `queries.sql`. The `UNIQUE` email column
   and `ON CONFLICT DO NOTHING` stop duplicates.

## Files

| File | Purpose |
| --- | --- |
| `intake.js` | Cleaning and validation logic for the n8n Code node |
| `schema.sql` | Creates the `leads` table |
| `queries.sql` | Insert query and a daily lead count |

## Example

Input:

```json
{ "name": "  Anna   Schmidt ", "email": "ANNA@Example.com", "phone": "+49 151 234-5678", "message": "Hello" }
```

Output of the Code node:

```json
{ "name": "Anna Schmidt", "email": "anna@example.com", "phone": "+491512345678",
  "message": "Hello", "status": "valid", "errors": [] }
```

## Setup

1. Run `schema.sql` in your PostgreSQL database.
2. In n8n, paste `intake.js` into a Code node ("Run Once for All Items").
3. Use the query in `queries.sql` in a Postgres node, with the lead fields as parameters.
4. Send a test request to the webhook URL.
