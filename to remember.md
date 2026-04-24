how i enabled RLS
```js
-- Turn on Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Rule 1: Anyone can read profiles (needed to check if partner is still bonded)
CREATE POLICY "Public Read Access" 
ON user_profiles FOR SELECT USING (true);

-- Rule 2: Users can ONLY update their own row (The ultimate security fix)
CREATE POLICY "Users can update own profile" 
ON user_profiles FOR UPDATE 
USING (id = current_setting('request.jwt.claims')::json->>'sub' /* or however you auth */);
```

how i bypass RLS for vip functions :-

```js 
-- 1. Drop the old functions so we can replace them
DROP FUNCTION IF EXISTS spend_donuts(text, bigint);
DROP FUNCTION IF EXISTS add_donuts(text, bigint);

-- 2. Recreate spend_donuts with SECURITY DEFINER
CREATE OR REPLACE FUNCTION spend_donuts(uname text, p_amount bigint)
RETURNS boolean AS $$
DECLARE
  curr_donuts bigint;
BEGIN
  -- FOR UPDATE locks the row, preventing race conditions
  SELECT donuts INTO curr_donuts FROM user_profiles WHERE id = uname FOR UPDATE;
  
  IF curr_donuts >= p_amount THEN
    UPDATE user_profiles SET donuts = donuts - p_amount WHERE id = uname;
    RETURN true;
  END IF;
  RETURN false;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER; -- <-- THIS BYPASSES RLS FOR THIS FUNCTION ONLY

-- 3. Recreate add_donuts with SECURITY DEFINER
CREATE OR REPLACE FUNCTION add_donuts(uname text, amount bigint)
RETURNS void AS $$
BEGIN
  UPDATE user_profiles SET donuts = donuts + amount WHERE id = uname;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER; -- <-- THIS BYPASSES RLS FOR THIS FUNCTION ONLY
```