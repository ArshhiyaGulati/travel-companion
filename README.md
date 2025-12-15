🗺️ TravelGo - Travel Companion App
Show Image
A modern, interactive travel exploration web application built with React that helps users discover restaurants, hotels, and attractions in real-time using interactive maps.


🌟 Features
🏠 Main Website

Beautiful Landing Page - Engaging hero section with travel imagery
Service Showcase - Display travel services (Ticket Booking, Hotel Booking, Tour Planning)
Popular Destinations - Featured travel destinations with ratings
Package Deals - Curated travel packages with pricing
User Reviews - Customer testimonials and feedback
Newsletter Subscription - Stay updated with travel deals

🗺️ Live Explore Feature (NEW!)

Interactive Map - Powered by Leaflet + OpenStreetMap (No credit card required!)
Real-time Place Discovery - Find nearby restaurants, hotels, and attractions
Category Filtering - Switch between Restaurants, Hotels, and Attractions
Rating Filters - Filter places by minimum rating (3★+, 4★+, 4.5★+)
Location Detection - Automatically detects user's current location
Clickable Markers - Click map markers to see place details
Detailed Place Cards - View photos, ratings, reviews, cuisine types, and addresses
Responsive Design - Works seamlessly on desktop and mobile devices

🛠️ Tech Stack
Frontend

React.js - UI library
React Router - Client-side routing
Styled Components - CSS-in-JS styling
Leaflet - Interactive maps (FREE, no API key needed!)
React Icons - Icon library

APIs (Optional)

RapidAPI Travel Advisor - Restaurant/Hotel/Attraction data (can use mock data instead)

Development Tools

Create React App - Project setup
npm - Package management

📦 Installation
Prerequisites

Node.js (v14 or higher)
npm or yarn

Step 1: Clone the Repository
bashgit clone https://github.com/yourusername/travelgo.git
cd travelgo
Step 2: Install Dependencies
bashnpm install
Step 3: Install Additional Packages
bashnpm install leaflet react-router-dom styled-components react-icons
Step 4: Environment Variables (Optional - for real API)
If you want to use real API data instead of mock data, create a .env file in the root directory:
env# OPTIONAL: Only if using RapidAPI
REACT_APP_RAPIDAPI_KEY=your_rapidapi_key_here
Note: The app works perfectly with mock data - NO API keys or credit cards required!
Step 5: Start Development Server
bashnpm start
The app will open at http://localhost:3000
📁 Project Structure
TravelGo-main/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── TravelGo.png
│   │   ├── Profile.png
│   │   └── ... (images)
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx
│   │   ├── Cover.js
│   │   ├── Service.js
│   │   ├── Destinations.js
│   │   ├── Packages.js
│   │   ├── Reviews.js
│   │   ├── Footer.js
│   │   ├── SignIn.js
│   │   ├── ExplorePage.js         
│   │   ├── MapView.js             
│   │   ├── LivePlaceCard.js       
│   │   ├── LivePlaceList.js       
│   │   ├── CategoryFilter.js      
│   │   ├── RatingFilter.js        
│   │   └── mockData.js            
│   ├── styles/
│   │   ├── explore.css            
│   │   └── ... (other styles)
│   ├── App.js
│   └── index.js
├── .env (optional)
├── .gitignore
├── package.json
└── README.md
🚀 Usage
Navigating the App

Homepage (/)

Browse featured destinations
View package deals
Read customer reviews
Subscribe to newsletter


Explore Page (/explore) ⭐ NEW FEATURE

Allow location access (or it defaults to Ludhiana, Punjab)
Switch between categories: Restaurants, Hotels, Attractions
Use rating filters to refine results
Click markers on map to see details
Scroll through place cards for more information
Click "Go to Sample Location" to see mock data locations


About Us (/about)

Learn about TravelGo


Packages (/packages)

Browse all travel packages



🔑 API Setup (Optional)
Using Mock Data (Default - No Setup Needed!)
The app comes with realistic mock data for Ludhiana, Punjab, India. No API keys required!
Using Real API (Optional)
If you want real-time data:
1. Sign up for RapidAPI

Go to https://rapidapi.com
Create a free account (no credit card for Basic tier)

2. Subscribe to Travel Advisor API

Search "Travel Advisor"
Subscribe to Basic (FREE) plan: 500 requests/month
Copy your API key

3. Update .env file
envREACT_APP_RAPIDAPI_KEY=your_actual_key_here
4. Update ExplorePage.js
Uncomment the real API code and comment out the mock data version
🎨 Customization
Changing Theme Colors
Edit the color values in styled components:

Primary Green: #00B98E
Secondary Green: #00a651

Adding More Mock Data
Edit src/components/mockData.js:
javascriptexport const mockRestaurants = [
  {
    location_id: "...",
    name: "Your Restaurant",
    latitude: "...",
    longitude: "...",
    // ... more fields
  }
];
Changing Default Map Location
Edit ExplorePage.js:
javascriptconst [mapCenter, setMapCenter] = useState({ 
  lat: YOUR_LATITUDE, 
  lng: YOUR_LONGITUDE 
});
📱 Responsive Design
The app is fully responsive and works on:

✅ Desktop (1920px+)
✅ Laptop (1366px - 1920px)
✅ Tablet (768px - 1366px)
✅ Mobile (320px - 768px)

🐛 Troubleshooting
Map Not Loading
bash# Reinstall Leaflet
npm uninstall leaflet
npm install leaflet
npm start
Location Not Detected

Allow location access in browser
Or use "Go to Sample Location" button
Check browser console for errors

Mock Data Not Showing

Verify mockData.js exists in src/components/
Check import statement in ExplorePage.js
Restart dev server

Routing Issues

Ensure React Router is installed: npm install react-router-dom
Check App.js has proper <Routes> setup
Clear browser cache

Styling Issues

Verify explore.css exists in src/styles/
Check import path in ExplorePage.js
Inspect element in browser DevTools

🔒 Security Notes

No API keys in repository - Use .env file (already in .gitignore)
Leaflet is 100% free - No credit card or API limits
Mock data is safe - No external dependencies
Frontend-only - No backend security concerns for demo

🚧 Known Limitations

Mock data is limited to Ludhiana area (easily customizable)
RapidAPI has 500 requests/month on free tier
Browser geolocation requires HTTPS in production
Map markers only show for places with valid coordinates

🔮 Future Enhancements

 User authentication and profiles
 Save favorite places
 Create custom trip itineraries
 Share locations with friends
 Reviews and ratings from users
 Booking integration
 Offline mode with cached data
 Multi-language support
 Dark mode
 Advanced search filters
 Route planning between places

🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository
Create a feature branch (git checkout -b feature/AmazingFeature)
Commit changes (git commit -m 'Add some AmazingFeature')
Push to branch (git push origin feature/AmazingFeature)
Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
👥 Authors

Arshhiya Gulati - Initial work - https://github.com/ArshhiyaGulati

🙏 Acknowledgments

Leaflet - For free, open-source mapping
OpenStreetMap - For map tiles
Unsplash - For placeholder images
RapidAPI - For travel data API
React Community - For amazing tools and libraries

📞 Contact & Support

Email: arshhiyagulati@gmail.com
GitHub: https://github.com/ArshhiyaGulati
Issues: GitHub Issues

⭐ Show Your Support
Give a ⭐️ if this project helped you!
