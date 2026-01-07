# Test Driver Signup API

## Test creating a driver via Postman or curl

### Create a test driver:

```bash
curl -X POST https://cabbooking-backend.vercel.app/api/driver-signup/signup \
  -H "Content-Type: application/json" \
  -d "{\"fullName\":\"Test Driver 1\",\"mobile\":\"1111111111\",\"password\":\"test123\"}"
```

```bash
curl -X POST https://cabbooking-backend.vercel.app/api/driver-signup/signup \
  -H "Content-Type: application/json" \
  -d "{\"fullName\":\"Test Driver 2\",\"mobile\":\"2222222222\",\"password\":\"test123\"}"
```

### Then login as admin and fetch drivers

Make sure you're logged in as an admin user, then the frontend should show the drivers.

### Quick Check - Are there any drivers in DB?

The issue might be:
1. No drivers created yet in the database
2. Not logged in (token missing)
3. Wrong API endpoint

Check your browser console for error messages!
