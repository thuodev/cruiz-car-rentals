# Car Rental Website v2

A modern, responsive car rental booking website built with HTML, CSS, and vanilla JavaScript. This project provides a user-friendly interface for browsing available vehicles, checking rental rates, and viewing customer reviews.

Live site: https://cruiz-car-rentals.vercel.app/

![Car Rental Website](assets/images/hero-bg.png)

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [File Descriptions](#file-descriptions)
- [Features in Detail](#features-in-detail)
- [Future Enhancements](#future-enhancements)
- [Browser Support](#browser-support)
- [License](#license)

## ✨ Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Dynamic Car Listings** - Browse and search available rental vehicles
- **Smart Search** - Filter cars by name/model in real-time
- **Booking Form** - Easy-to-use reservation form with date validation
- **Customer Reviews** - Display of real customer testimonials with star ratings
- **Service Overview** - 3-step rental process explanation
- **Newsletter Signup** - Email subscription for updates
- **Smooth Animations** - ScrollReveal effects for engaging page interactions
- **Mobile Menu** - Hamburger navigation for smaller screens

## 📁 Project Structure

```
car-rental-site-v2/
├── index.html          # Main HTML file with page structure
├── README.md           # Project documentation (this file)
├── assets/
│   ├── style.css       # Styling and responsive design
│   ├── main.js         # JavaScript functionality
│   └── images/
│       ├── hero-bg.png           # Hero section background
│       ├── jeep.png              # Logo image
│       ├── about.png             # About section image
│       ├── ios.png               # iOS app store badge
│       ├── play.png              # Google Play store badge
│       ├── car1.jpg - car6.jpg   # Car listing images
│       └── rev1.jpg - rev3.jpg   # Customer review images
```

## 🛠 Technologies Used

- **HTML5** - Semantic markup and form elements
- **CSS3** - Grid, Flexbox, media queries for responsiveness
- **JavaScript (ES6)** - Dynamic content rendering and form handling
- **Boxicons** - Icon library for UI elements
- **Google Fonts (Poppins)** - Modern typography
- **ScrollReveal** - Scroll animation library
- **Live Server** - Local development server

## 🚀 Installation & Setup

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)
- Live Server extension (optional but recommended)

### Steps

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd car-rental-site-v2
   ```

2. **Open with Live Server (Recommended)**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Site will open at `http://127.0.0.1:5500`

3. **Or view the deployed site**
  - Open https://cruiz-car-rentals.vercel.app/

4. **Or open directly in browser**
   - Simply open `index.html` in your web browser

## 📖 Usage

### Booking a Car

1. **Enter Location** - Search for your preferred pickup location
2. **Select Dates** - Choose pickup and return dates
3. **Submit** - Click "Submit" to view available cars for your dates
4. **Search Vehicles** - Use the search bar in the Services section to filter by car model
5. **Rent Now** - Click the "Rent Now" button on any vehicle

### Navigating the Site

- **Home** - Landing page with booking form
- **Ride** - How the rental process works
- **Services** - Browse available vehicles with prices
- **About** - Information about the company
- **Reviews** - Customer testimonials
- **Newsletter** - Subscribe for updates

## 📄 File Descriptions

### index.html

The main HTML structure containing:

- Navigation header with logo and menu
- Hero section with booking form
- "How it works" section
- Car listings container (dynamically populated)
- About section
- Reviews section (dynamically populated)
- Newsletter signup
- Footer with social links

### assets/style.css

Comprehensive styling including:

- **Color Scheme** - Orange (#fe5b3d) and yellow (#ffac38) gradients
- **Layout** - CSS Grid and Flexbox for responsive design
- **Header** - Fixed navigation bar with responsive menu toggle
- **Hero Section** - Background image with booking form overlay
- **Sections** - Consistent styling across all page sections
- **Responsive Breakpoints**:
  - 991px and below
  - 881px and below
  - 768px and below (tablet/mobile)
  - 568px and below (small mobile)
  - 350px and below (extra small)

### assets/main.js

JavaScript functionality:

- **Mobile Menu Toggle** - Hamburger menu interaction
- **Dynamic Car Rendering** - Displays cars from `carsData` array
- **Dynamic Review Rendering** - Shows reviews from `reviewsData` array
- **Search Functionality** - Real-time car filtering by name
- **Form Validation** - Date validation and booking form handling
- **ScrollReveal** - Animation on scroll effects

## 🎯 Features in Detail

### Dynamic Car Listing

The `carsData` array contains 6 sample vehicles with:

- Year and title
- Price (purchase) and monthly rental rate
- Car image

Edit `main.js` to add more cars or modify existing ones.

### Customer Reviews

The `reviewsData` array contains 3 sample reviews with:

- Customer name and image
- Star rating (0-5)
- Review text

Add more reviews by extending the `reviewsData` array.

### Responsive Grid

- **Desktop (2 columns)**: Full-width layout with form overlay
- **Tablet (881px)**: Background position adjusted
- **Mobile (768px)**: Single column layout with stacked form
- **Extra Small (350px)**: Optimized padding and font sizes

### Form Validation

- Location field is required
- Pickup date cannot be in the past
- Return date must be after pickup date
- Submit shows success message

## 🔮 Future Enhancements

Potential features to add:

### Functionality

- [ ] Backend API integration for real bookings
- [ ] User authentication (Sign In/Sign Up)
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications for bookings
- [ ] Admin dashboard for managing cars and bookings
- [ ] Database integration (MongoDB, Firebase)
- [ ] Advanced search filters (car type, price range, features)
- [ ] Real-time availability tracking
- [ ] Google Maps integration for locations

### UI/UX Improvements

- [ ] Dark mode theme
- [ ] Multi-language support (i18n)
- [ ] Image optimization and lazy loading
- [ ] Improved mobile navigation
- [ ] Accessibility improvements (ARIA labels)
- [ ] FAQ section
- [ ] Blog/News section
- [ ] Live chat support

### Performance

- [ ] Image optimization and compression
- [ ] CSS/JS minification
- [ ] Caching strategies
- [ ] Performance monitoring
- [ ] SEO optimization

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📱 Responsive Breakpoints

| Device       | Width     | Layout                          |
| ------------ | --------- | ------------------------------- |
| Desktop      | 992px+    | 2 columns, full features        |
| Tablet       | 768-991px | Adjusted spacing, single menu   |
| Mobile       | 568-767px | Single column, hamburger menu   |
| Small Mobile | <568px    | Minimal padding, compact layout |
| Extra Small  | <350px    | Optimized for tiny screens      |

## 🎨 Color Scheme

- **Primary Orange** - `#fe5b3d`
- **Secondary Yellow** - `#ffac38`
- **Text Color** - `#444`
- **Background Light** - `#eeeff1`
- **Accent Blue** - `#474fa0`
- **Gradient** - `linear-gradient(#fe5b3d, #ffac38)`

## 🔧 Customization

### Change Colors

Edit `:root` CSS variables in `style.css`:

```css
:root {
  --main-color: #fe5b3d;
  --second-color: #ffac38;
  --text-color: #444;
  --gradient: linear-gradient(#fe5b3d, #ffac38);
}
```

### Add More Cars

Edit `main.js` and add to `carsData` array:

```javascript
{
  year: 2023,
  title: "Your Car Title",
  price: "$XX,XXX",
  monthly: "$XXX",
  image: "assets/images/your-image.jpg",
}
```

### Change Fonts

Update `@import` in `style.css`:

```css
@import url("https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap");
```

## 📝 Notes

- All car and review data is currently hardcoded in JavaScript
- No backend server is required for basic functionality
- Images should be optimized for web before adding
- Hero background image size is 1.2MB (consider optimization for production)

## 🤝 Contributing

Feel free to fork, modify, and improve this project. Some areas for contribution:

- Performance optimization
- Additional features
- Bug fixes
- UI/UX improvements
- Documentation updates

## 🔐 Authentication

- Added signup and sign in pages for user authentication.
- Signup collects name, email, and password and performs basic client-side validation.
- Sign in accepts email and password and sets a simple client-side session (no backend required).
- Authentication pages are implemented as static HTML/CSS/JS and can be integrated with a backend later.


## 📧 Support

For questions or issues, please open an issue or contact the project maintainer.

## 📄 License

This project is open source and available under the MIT License.

---

**Last Updated**: May 2026  
**Version**: 2.0  
**Author**: Car Rental Team
