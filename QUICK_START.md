# 🚀 KheloZone Admin - Quick Start (2 minutes)

## Step 1: View Admin Pages
```bash
npm run dev
# Visit: http://localhost:3000/admin
```

Done! You can now see:
- Admin Dashboard at `/admin`
- Bookings at `/admin/bookings`
- Users at `/admin/users`
- And 5 more pages...

---

## Step 2: Setup Notifications (Optional)

### Install Python packages
```bash
pip install -r requirements.txt
```

### Create `.env.local` file with:
```env
# Gmail (get app password from https://myaccount.google.com/apppasswords)
GMAIL_EMAIL=your-email@gmail.com
GMAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx

# Twilio (get from https://www.twilio.com/console)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155552671
```

### Run Python API
```bash
python notification_api.py
# API runs at: http://localhost:8000
```

---

## Step 3: Test Notifications

1. Go to: http://localhost:3000/admin/bookings
2. Click **Send** button on any booking
3. Check your email & WhatsApp ✅

---

## 📚 Need More Help?

- **Features Guide**: Read `ADMIN_PANEL_README.md`
- **Setup Details**: Read `NOTIFICATION_SETUP.md`
- **Full Deployment**: Read `DEPLOYMENT_GUIDE.md`
- **Project Overview**: Read `PROJECT_SUMMARY.md`

---

## ✅ All Pages Ready

| Page | URL | Features |
|------|-----|----------|
| Dashboard | `/admin` | KPI cards, bookings, approvals |
| Bookings | `/admin/bookings` | Search, filter, send SMS |
| Users | `/admin/users` | Directory, filter, manage |
| Approvals | `/admin/approvals` | Academy review, approve/reject |
| Analytics | `/admin/analytics` | Charts, trends, metrics |
| Academies | `/admin/academies` | Academy list, CRUD |
| Billings | `/admin/billings` | Invoices, payments |
| Rewards | `/admin/rewards` | Reward programs |

---

**Status**: ✅ Complete | **Version**: 1.0.0 | **Ready**: Production
