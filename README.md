# 🏨 HotelBook - Hotel Booking Platform

A modern, full-featured hotel booking application built with React, Material-UI, and Vite. This application provides a seamless experience for users to search, browse, and book hotels across India.

## ✨ Features

### 🎯 Core Features
- **Hotel Search & Booking**: Browse and book hotels with advanced filtering
- **Car Rental Service**: Integrated car rental booking system
- **Interactive Map View**: Visualize hotel locations using Leaflet maps
- **User Authentication**: Login/Register with protected routes
- **Booking Management**: View and manage your bookings
- **Admin Dashboard**: Comprehensive analytics and booking management
- **Responsive Design**: Mobile-first, fully responsive UI

### 🎨 UI/UX Features
- **Dark/Light Theme**: Toggle between themes with persistent preference
- **Multi-language Support**: English and Hindi language options
- **Advanced Filters**: Filter by price, rating, amenities, and location
- **Image Gallery**: Full-screen image viewer for hotel photos
- **Guest Reviews**: Display and manage hotel reviews
- **Coupon System**: Apply discount coupons to bookings
- **Payment Options**: Pay at hotel or online payment simulation

### 🛠️ Technical Features
- **PWA Support**: Progressive Web App with offline capabilities
- **Local Storage**: Persistent data storage for bookings and preferences
- **Favorites System**: Save favorite hotels
- **Notification System**: Email and SMS notifications (simulated)
- **Booking Calendar**: Visual calendar view of bookings

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hotelbook
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 🏗️ Project Structure

```
hotelbook/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── MapView.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── Loading.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── HotelDetails.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── MyBookings.jsx
│   │   ├── CarRental.jsx
│   │   └── AdminDashboard.jsx
│   ├── contexts/           # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── LanguageContext.jsx
│   ├── lib/                # Utility functions and data
│   │   ├── sampleHotels.js
│   │   ├── sampleCars.js
│   │   ├── bookings.js
│   │   ├── carBookings.js
│   │   ├── coupons.js
│   │   ├── favorites.js
│   │   ├── reviews.js
│   │   └── notifications.js
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   ├── theme.js            # MUI theme configuration
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Tech Stack

- **Frontend Framework**: React 18
- **UI Library**: Material-UI (MUI) v7
- **Routing**: React Router v6
- **Maps**: Leaflet & React-Leaflet
- **Build Tool**: Vite
- **State Management**: React Context API
- **Styling**: MUI Emotion + Custom CSS
- **PWA**: Vite PWA Plugin

## 🔑 Key Pages

### Home Page
- Hero section with search functionality
- Featured destinations and trending cities
- Hotel listings with filters
- Interactive map view
- Car rental preview

### Hotel Details
- Image gallery with full-screen viewer
- Detailed property information
- Room types and pricing
- Guest reviews and ratings
- Booking form with date selection
- Coupon application

### My Bookings
- List of hotel and car bookings
- Booking calendar view
- Cancel booking functionality
- Booking details and status

### Admin Dashboard
- Revenue analytics
- Booking statistics
- Top destinations
- Recent bookings table
- Revenue breakdown charts

## 🎯 Features in Detail

### Authentication
- Simple email-based authentication (demo mode)
- Protected routes for authenticated users
- Admin-only routes for dashboard access
- Persistent login state

### Booking System
- Date range selection
- Guest count (adults/children)
- Room type selection
- Payment method choice
- Coupon code application
- Booking confirmation

### Filtering & Search
- Location-based search with autocomplete
- Price range slider
- Minimum rating filter
- Amenity filters (pool, wifi, spa, etc.)
- Food/restaurant filter

### Theme System
- Light and dark mode
- Persistent theme preference
- Smooth transitions
- Custom color schemes

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Mobile Support

Fully responsive design optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## 🔐 Demo Credentials

**Regular User:**
- Email: Any email address
- Password: Any password

**Admin User:**
- Email: admin@hotel.com
- Password: Any password

## 🎨 Customization

### Theme Colors
Edit `src/theme.js` to customize the color scheme:
```javascript
primary: {
  main: '#1976d2',  // Change primary color
}
```

### Sample Data
Edit `src/lib/sampleHotels.js` and `src/lib/sampleCars.js` to modify the sample data.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ for hotel booking enthusiasts

## 🙏 Acknowledgments

- Material-UI for the excellent component library
- Unsplash for the beautiful hotel images
- OpenStreetMap for map tiles
- React community for amazing tools and libraries
