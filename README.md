# EcoThreads - Sustainable Fashion E-commerce

A Next.js e-commerce application for EcoThreads, an eco-friendly clothing brand.

## Features

- User authentication (login/register)
- Admin authentication and dashboard
- Role-based navigation
- MongoDB integration
- Responsive design with Tailwind CSS
- Eco-friendly branding and styling

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB database (local or cloud)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EcoThreads
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with:
```
MONGODB_URI=your-mongodb-connection-string
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) to see the application.

## Usage

### User Flow
1. Visit the homepage
2. Click "Register" to create a user account
3. After registration, you'll be redirected to the products page
4. Use "Login" to sign in to existing accounts

### Admin Flow
1. Visit the homepage
2. Click "Admin Sign Up" to create an admin account
3. After registration, you'll be redirected to the admin dashboard

## Project Structure

```
src/
├── app/
│   ├── api/auth/          # Authentication API routes
│   ├── login/             # User login page
│   ├── register/          # User registration page
│   ├── products/          # Products page (for users)
│   └── admin/
│       ├── register/      # Admin registration page
│       └── dashboard/     # Admin dashboard
├── lib/
│   └── mongodb.ts         # MongoDB connection utility
└── models/
    └── User.ts            # User model
```

## Technologies Used

- Next.js 16
- TypeScript
- Tailwind CSS
- MongoDB
- Mongoose
- bcryptjs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
