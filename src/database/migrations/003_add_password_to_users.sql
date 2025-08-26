-- Step 1: Add as nullable
ALTER TABLE users ADD COLUMN password TEXT;

-- Step 2: Backfill with a placeholder (if you have existing rows)
UPDATE users SET password = 'TEMP_HASH' WHERE password IS NULL;

-- Step 3: Enforce NOT NULL
ALTER TABLE users ALTER COLUMN password SET NOT NULL;
