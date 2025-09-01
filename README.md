# 🍕 Fast React Pizza

A modern, full-featured pizza ordering application built with React, Redux Toolkit, and React Router. This project demonstrates advanced React patterns including state management, routing, form handling, and API integration.

## ✨ Features

- **🍕 Menu Browsing**: Browse through a variety of delicious pizzas with detailed information
- **🛒 Shopping Cart**: Add items to cart, adjust quantities, and manage your order
- **👤 User Management**: Simple username-based user system
- **📍 Location Services**: Automatic address detection using geolocation
- **⚡ Priority Orders**: Option to prioritize your order for faster delivery
- **📱 Responsive Design**: Beautiful, mobile-first design with Tailwind CSS
- **🔄 Real-time Updates**: Live cart updates and order status tracking
- **📋 Order History**: View and track your order status

## 🚀 Tech Stack

- **Frontend**: React 18, React Router DOM 6
- **State Management**: Redux Toolkit, React Redux
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Code Quality**: ESLint, Prettier
- **API**: RESTful API integration

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd fast-react-pizza
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code quality issues

## 🏗️ Project Structure

```
src/
├── features/           # Feature-based organization
│   ├── cart/          # Shopping cart functionality
│   ├── menu/          # Menu display and items
│   ├── order/         # Order creation and tracking
│   └── users/         # User management
├── services/          # API services and external integrations
├── ui/               # Reusable UI components
├── utils/            # Utility functions and helpers
├── store.js          # Redux store configuration
└── App.jsx           # Main application component
```

## 🎯 Key Features Explained

### State Management

- **Redux Toolkit**: Centralized state management for cart, user, and application state
- **React Redux**: Efficient component-to-store connections
- **Persistent Cart**: Cart state persists across page refreshes

### Routing

- **React Router DOM**: Client-side routing with data loading
- **Protected Routes**: Order-related routes with proper authentication
- **Error Boundaries**: Graceful error handling for failed route loads

### Form Handling

- **React Router Actions**: Server-like form submissions with validation
- **Real-time Validation**: Phone number and address validation
- **Geolocation Integration**: Automatic address detection

### API Integration

- **RESTful API**: Integration with external pizza ordering API
- **Error Handling**: Comprehensive error handling for network requests
- **Loading States**: User-friendly loading indicators

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Interface**: Clean, intuitive design with smooth animations
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Loading States**: Skeleton loaders and progress indicators
- **Error Handling**: User-friendly error messages and fallbacks

## 🔧 Configuration

### Environment Variables

The application uses a public API endpoint. For production, consider:

- Setting up environment variables for API URLs
- Implementing proper authentication
- Adding rate limiting and error monitoring

### Tailwind CSS

The project uses Tailwind CSS for styling. Configuration can be found in `tailwind.config.js`.

### Vite Configuration

Build configuration is in `vite.config.js` with ESLint integration for development.

## 🚀 Deployment

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built as part of the React course curriculum
- Uses the Fast Pizza API for backend services
- Inspired by modern e-commerce best practices

---

**Happy Pizza Ordering! 🍕✨**
