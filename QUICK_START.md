# 🚀 Quick Start Guide

## ⚡ Get Started in 3 Steps

### 1️⃣ Install Dependencies
```bash
cd hotelbook
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open Browser
Navigate to: **http://localhost:5173**

---

## 🎯 Quick Navigation

### Main Features
- **Home**: http://localhost:5173/
- **Ride Booking**: http://localhost:5173/ride
- **Hotel Details**: http://localhost:5173/hotel/h1
- **Car Rental**: http://localhost:5173/cars
- **My Bookings**: http://localhost:5173/my-bookings
- **Admin Dashboard**: http://localhost:5173/admin

### Authentication
- **Login**: http://localhost:5173/login
- **Register**: http://localhost:5173/register

---

## 🔑 Test Accounts

### Regular User
- **Method 1**: Enter any email/password
- **Method 2**: Click "Sign in with Google"
- **Method 3**: Click "Sign in with Facebook"

### Admin Access
- **Email**: admin@hotel.com
- **Password**: anything
- **Access**: Admin Dashboard unlocked

---

## 🎨 Key Features to Try

### 🏨 Hotel Booking
1. Browse hotels on home page
2. Use filters (price, rating, amenities)
3. Click "View on Map" to see location
4. Click hotel card to view details
5. Book with promo code: **FIRST50**

### 🚗 Ride Booking
1. Go to `/ride` page
2. Enter pickup and dropoff locations
3. Select vehicle type (10 options!)
4. See dynamic pricing with surge
5. Apply promo: **GREEN10** for eco rides
6. Split payment among passengers
7. View carbon footprint

### 💳 Promo Codes
- **FIRST50**: ₹50 off (min ₹100)
- **SAVE20**: 20% off (min ₹200)
- **WEEKEND**: 30% off weekends
- **GREEN10**: 10% off green rides

---

## 🎭 Social Login Demo

### Google Sign-In
1. Click "Sign in with Google"
2. Wait 1 second (simulated)
3. Logged in as Google User
4. Avatar automatically set

### Facebook Sign-In
1. Click "Sign in with Facebook"
2. Wait 1 second (simulated)
3. Logged in as Facebook User
4. Avatar automatically set

---

## 🌈 Theme & Language

### Switch Theme
- Click theme toggle in navbar
- Choose Light or Dark mode
- Preference saved automatically

### Change Language
- Select language dropdown in navbar
- Choose English or Hindi
- Content updates instantly

---

## 📱 Mobile Testing

### Responsive Design
1. Open DevTools (F12)
2. Toggle device toolbar
3. Test on different screen sizes:
   - iPhone (375px)
   - iPad (768px)
   - Desktop (1920px)

### PWA Installation
1. Look for install prompt
2. Click "Install App"
3. Use as standalone app

---

## 🎯 Feature Highlights

### Dynamic Pricing
- **Base fare** + Distance + Time
- **Surge pricing** during peak hours
- **Weather adjustments** for rain/storm
- **Night charges** after 11 PM
- **GST** automatically calculated

### Vehicle Types
1. 🚗 **Economy** - ₹50 base
2. 🚙 **Premium** - ₹80 base
3. 🚐 **SUV** - ₹120 base
4. 🏎️ **Luxury** - ₹200 base
5. 🏍️ **Bike** - ₹20 base
6. 🛺 **Auto** - ₹30 base
7. 🔋 **Green** - ₹60 base (Electric!)
8. 🐕 **Pet-Friendly** - ₹70 base
9. 👩 **Women-Only** - ₹60 base
10. ♿ **Accessible** - ₹100 base

### Eco-Friendly
- Green vehicles show **0 CO2**
- Regular vehicles show emissions
- Trees needed to offset displayed
- Encourage sustainable choices

---

## 🔧 Development Commands

### Start Dev Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📊 Admin Dashboard

### Access
1. Login as admin@hotel.com
2. Navigate to `/admin`
3. View analytics:
   - Total revenue
   - Booking statistics
   - Top destinations
   - Recent bookings

### Features
- Revenue breakdown charts
- Customer metrics
- Performance indicators
- Booking trends

---

## 🎨 Customization

### Change Colors
Edit `src/theme.js`:
```javascript
primary: {
  main: '#1976d2', // Your color
}
```

### Add Hotels
Edit `src/lib/sampleHotels.js`:
```javascript
{
  id: 'h21',
  name: 'Your Hotel',
  city: 'Your City',
  price: 150,
  // ... more properties
}
```

### Add Vehicle Types
Edit `src/lib/rideData.js`:
```javascript
{
  id: 'custom',
  name: 'Custom Vehicle',
  basePrice: 100,
  // ... more properties
}
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### Dependencies Issue
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Map Not Loading
- Check internet connection
- Leaflet CSS imported in main.jsx
- Map container has height set

---

## 📚 Documentation

- **README.md** - Project overview
- **FEATURES.md** - Complete feature list
- **ENHANCEMENTS.md** - UI enhancements
- **RIDE_BOOKING_FEATURES.md** - Ride features
- **PROJECT_SUMMARY.md** - Comprehensive summary
- **QUICK_START.md** - This file

---

## 🎉 Have Fun!

Explore all features:
- ✅ Book hotels with filters
- ✅ Book rides with dynamic pricing
- ✅ Try social login
- ✅ Apply promo codes
- ✅ Split payments
- ✅ View carbon footprint
- ✅ Check admin dashboard
- ✅ Toggle dark mode
- ✅ Switch languages

---

## 💡 Tips

1. **Use Chrome DevTools** for best experience
2. **Try mobile view** for responsive design
3. **Test all vehicle types** to see pricing
4. **Apply promo codes** for discounts
5. **Check admin dashboard** for analytics
6. **Toggle theme** to see dark mode
7. **Use social login** for quick access

---

## 🚀 Next Steps

### For Development
1. Integrate real backend API
2. Add WebSocket for real-time tracking
3. Implement payment gateway
4. Add SMS/Email services
5. Deploy to production

### For Testing
1. Test all booking flows
2. Try different screen sizes
3. Test social authentication
4. Verify calculations
5. Check responsive design

---

**🎊 You're all set! Start exploring the platform!**

**Development Server**: http://localhost:5173
**Documentation**: Check all .md files in project root

**Questions?** Check the comprehensive documentation files!
