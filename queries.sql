-- 1) Save a valid lead. If the email already exists, do nothing.
--    RETURNING gives back a row only when a NEW lead was saved,
--    so the next n8n node can tell new leads from duplicates.
INSERT INTO leads (name, email, phone, message)
VALUES ($1, $2, $3, $4)
ON CONFLICT (email) DO NOTHING
RETURNING id;

-- 2) How many new leads came in per day (for a simple daily report)
SELECT created_at::date AS day, COUNT(*) AS new_leads
FROM leads
GROUP BY day
ORDER BY day DESC;
