# KheloZone Booking Notification System Setup Guide

## Overview
This guide helps you set up the Python booking notification agent that sends booking confirmations via **Gmail** and **WhatsApp**.

---

## Prerequisites

- Python 3.8 or higher
- Gmail account
- Twilio account (for WhatsApp)
- Basic understanding of environment variables

---

## Step 1: Install Dependencies

```bash
# Navigate to project directory
cd c:\Users\chiti\Desktop\KZ\khelozone

# Install required packages
pip install -r requirements.txt
```

---

## Step 2: Setup Gmail Configuration

### 2.1 Enable Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification** (if not already enabled)
3. Go to **App Passwords**
4. Select "Mail" and "Windows Computer"
5. Google will generate a 16-character password
6. Copy this password (do NOT use your regular password)

### 2.2 Add Credentials to .env

Create a `.env.local` file in the project root:

```bash
# Copy from .env.example
cp .env.example .env.local
```

Edit `.env.local` and add:

```env
GMAIL_EMAIL=your-email@gmail.com
GMAIL_PASSWORD=your-16-char-app-password
```

---

## Step 3: Setup Twilio for WhatsApp

### 3.1 Create Twilio Account

1. Sign up at [Twilio.com](https://www.twilio.com/)
2. Verify your account and add payment method
3. Go to **Console** > **Messaging**

### 3.2 Configure WhatsApp Sandbox

1. Go to **Messaging** > **WhatsApp** > **Learn**
2. Join the WhatsApp Sandbox:
   - Send message "join your-code" to the sandbox number
   - You'll receive a sandbox number like: `whatsapp:+14155552671`

### 3.3 Get Your Credentials

1. Go to **Account** > **API Keys & Tokens**
2. Copy your:
   - **Account SID**
   - **Auth Token**
3. Go back to **Messaging** > **WhatsApp** and copy your **Sandbox Number**

### 3.4 Add to .env

```env
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155552671
```

---

## Step 4: Run the API Server

### Option 1: Development Mode

```bash
python notification_api.py
```

The server will start at: `http://localhost:8000`

### Option 2: Production Mode

```bash
uvicorn notification_api:app --host 0.0.0.0 --port 8000
```

---

## Step 5: API Documentation

Access the interactive API docs at: **http://localhost:8000/docs**

### Available Endpoints:

#### Health Check
```
GET /health
```

#### Send Single Notification
```
POST /send-notification
Content-Type: application/json

{
  "booking_details": {
    "booking_id": "BK001",
    "user_name": "Raj Kumar",
    "user_email": "raj@example.com",
    "phone_number": "+91 9876543210",
    "sport": "Bowling Machine",
    "academy_name": "KheloZone Premium",
    "court_name": "Lane 3",
    "date": "2024-03-17",
    "time": "11:00 AM - 12:00 PM",
    "duration": "60 minutes",
    "num_players": 2,
    "subtotal": "₹400",
    "taxes": "₹40",
    "total_amount": "₹440"
  },
  "send_email": true,
  "send_whatsapp": true
}
```

#### Send Bulk Notifications
```
POST /send-bulk
Content-Type: application/json

[
  { "booking_details": {...}, "send_email": true, "send_whatsapp": true },
  ...
]
```

#### Preview Email
```
POST /preview-email
```

#### Preview WhatsApp
```
POST /preview-whatsapp
```

---

## Step 6: Integrate with Next.js

### Create API Route

Create `app/api/send-booking-notification/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch('http://localhost:8000/send-notification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to send notification' },
      { status: 500 }
    );
  }
}
```

### Use in Admin Page

```typescript
// app/(khelozone)/admin/bookings/page.tsx

async function handleSendBill(booking) {
  try {
    const response = await fetch('/api/send-booking-notification', {
      method: 'POST',
      body: JSON.stringify({
        booking_details: {
          booking_id: booking.id,
          user_name: booking.userName,
          user_email: booking.email,
          phone_number: booking.phone,
          sport: booking.sport,
          academy_name: 'KheloZone Premium',
          court_name: booking.court,
          date: booking.date,
          time: booking.time,
          duration: '60 minutes',
          num_players: 2,
          subtotal: booking.amount,
          taxes: '₹40',
          total_amount: booking.amount,
        },
        send_email: true,
        send_whatsapp: true,
      }),
    });

    if (response.ok) {
      alert('Bill sent via email and WhatsApp!');
    }
  } catch (error) {
    console.error('Failed to send notification:', error);
  }
}
```

---

## Step 7: Testing

### Test with cURL

```bash
# Test email sending
curl -X POST http://localhost:8000/send-notification \
  -H "Content-Type: application/json" \
  -d '{
    "booking_details": {
      "booking_id": "BK001",
      "user_name": "Test User",
      "user_email": "test@example.com",
      "phone_number": "+91 9876543210",
      "sport": "Bowling",
      "academy_name": "Test Academy",
      "court_name": "Court 1",
      "date": "2024-03-20",
      "time": "10:00 AM",
      "duration": "60 min",
      "num_players": 2,
      "subtotal": "₹400",
      "taxes": "₹40",
      "total_amount": "₹440"
    },
    "send_email": true,
    "send_whatsapp": false
  }'
```

---

## Troubleshooting

### Issue: "Gmail authentication failed"
- ✓ Ensure you're using App Password (not regular password)
- ✓ Enable 2-Step Verification on Gmail
- ✓ Check credentials in .env

### Issue: "Twilio credentials not configured"
- ✓ Verify Account SID and Auth Token in .env
- ✓ Check WhatsApp number format starts with "whatsapp:"

### Issue: "Port 8000 already in use"
```bash
# Change port
python notification_api.py --port 8001
```

---

## File Structure

```
khelozone/
├── booking_notification_agent.py     # Main agent class
├── notification_api.py               # FastAPI server
├── requirements.txt                  # Python dependencies
├── .env.example                      # Environment template
├── .env.local                        # Your credentials (git-ignored)
└── app/
    ├── api/
    │   └── send-booking-notification/
    │       └── route.ts             # Next.js API route
    └── (khelozone)/
        └── admin/
            └── bookings/            # Admin bookings page
```

---

## Security Best Practices

1. ✓ Never commit `.env.local` to git
2. ✓ Use app passwords instead of account password
3. ✓ Store credentials securely in production
4. ✓ Use environment variables for all sensitive data
5. ✓ Add rate limiting and authentication for API

---

## Support

For issues or questions:
- Check logs in console output
- Enable DEBUG mode in .env
- Review Twilio docs: https://www.twilio.com/docs
- Review Gmail docs: https://developers.google.com/gmail/api

---

## Next Steps

1. ✓ Setup credentials in .env.local
2. ✓ Install dependencies with `pip install -r requirements.txt`
3. ✓ Run Python API: `python notification_api.py`
4. ✓ Test endpoints at http://localhost:8000/docs
5. ✓ Integrate with Next.js admin pages
6. ✓ Deploy to production

Enjoy automated booking notifications! 
