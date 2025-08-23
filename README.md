# Blog Application

A full-stack blog application built with Node.js, Express.js, MongoDB, and EJS templating engine. This application allows users to create accounts, write blog posts, upload cover images, and comment on posts.

## Features

### User Authentication
- **User Registration & Login**: Secure signup and signin functionality
- **Password Hashing**: Passwords are hashed using HMAC SHA-256 with random salt
- **JWT Authentication**: JSON Web Token-based authentication system
- **Cookie-based Sessions**: Persistent login sessions using HTTP cookies
- **Role-based Access**: Support for USER and ADMIN roles

### Blog Management
- **Create Blog Posts**: Users can write and publish blog posts
- **Cover Image Upload**: Support for uploading cover images using Multer
- **View All Blogs**: Homepage displays all published blogs
- **Individual Blog View**: Detailed view for each blog post
- **User Profile Integration**: Blog posts show author information

### Comment System
- **Add Comments**: Authenticated users can comment on blog posts
- **Comment Display**: All comments are displayed on individual blog pages
- **User Association**: Comments are linked to their authors

## Tech Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **EJS**: Templating engine for server-side rendering

### Security & Authentication
- **JWT (jsonwebtoken)**: Token-based authentication
- **crypto**: Built-in Node.js module for password hashing
- **cookie-parser**: Cookie parsing middleware

### File Upload
- **Multer**: Middleware for handling file uploads
- **Path**: File path utilities

### Environment Management
- **dotenv**: Environment variable management

## Project Structure

```
├── config/
│   └── db.js              # Database configuration
├── controller/
│   └── userController.js  # User authentication controllers
├── middleware/
│   └── authentication.js # Authentication middleware
├── model/
│   ├── blog.js           # Blog schema
│   ├── comment.js        # Comment schema
│   └── user.js           # User schema
├── public/
│   ├── uploads/          # Uploaded images
│   └── image/            # Static images
├── routes/
│   ├── blog.js           # Blog routes
│   └── userRouter.js     # User routes
├── services/
│   └── auth.js           # Authentication utilities
├── views/                # EJS templates
├── .env                  # Environment variables
├── package.json          # Dependencies
└── server.js             # Main application file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-application
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5500
   SECRET_KEY=your-jwt-secret-key
   MONGODB_URI=mongodb://localhost:27017/blog-app
   ```

4. **Create required directories**
   ```bash
   mkdir -p public/uploads
   mkdir -p public/image
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system

6. **Run the application**
   ```bash
   npm start
   ```

7. **Access the application**
   Open your browser and navigate to `(https://blogify-com-u3lq.onrender.com/)`

## API Endpoints

### Authentication Routes
- `GET /signup` - Signup page
- `POST /signup` - Create new user account
- `GET /signin` - Signin page  
- `POST /signin` - User login
- `GET /logout` - User logout

### Blog Routes
- `GET /` - Homepage with all blogs
- `GET /addblog` - Create new blog page
- `POST /addblog` - Submit new blog post
- `GET /:id` - View individual blog post
- `POST /comment/:id` - Add comment to blog post

## Database Schema

### User Model
```javascript
{
  username: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  salt: String (required),
  profileImageURL: String (default: '/image/default.webp'),
  role: String (enum: ['USER', 'ADMIN'], default: 'USER'),
  timestamps: true
}
```

### Blog Model
```javascript
{
  title: String (required),
  body: String (required),
  coverImageURL: String (optional),
  createdBy: ObjectId (ref: 'user'),
  timestamps: true
}
```

### Comment Model
```javascript
{
  content: String (required),
  blogId: ObjectId (ref: 'blog'),
  createdBy: ObjectId (ref: 'user'),
  timestamps: true
}
```

## Security Features

- **Password Security**: Passwords are never stored in plain text
- **Salt-based Hashing**: Each password uses a unique random salt
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Form validation on both client and server side
- **File Upload Security**: Controlled file uploads with proper naming

## Key Dependencies

```json
{
  "express": "Web framework",
  "mongoose": "MongoDB ODM",
  "jsonwebtoken": "JWT implementation",
  "multer": "File upload handling",
  "cookie-parser": "Cookie parsing",
  "dotenv": "Environment variables",
  "ejs": "Templating engine"
}
```

## Usage

1. **Register**: Create a new account on the signup page
2. **Login**: Sign in with your credentials
3. **Create Blog**: Navigate to "Add Blog" to create a new post
4. **Upload Images**: Add cover images to your blog posts
5. **Comment**: Engage with other users by commenting on posts
6. **Browse**: Explore all blog posts on the homepage

## Development Notes

### Code Issues Identified
1. **Route Handler Mix-up**: In `userRouter.js`, the POST routes are swapped:
   - `router.post("/signin", signUpcontroller)` should use `signInController`
   - `router.post('/signup', signIncontroller)` should use `signUpController`

2. **Error Handling**: The signin error renders 'signup' template instead of 'signin'

### Potential Improvements
- Add input validation and sanitization
- Implement pagination for blogs
- Add search functionality
- Implement blog editing and deletion
- Add user profile management
- Implement email verification
- Add CSRF protection
- Implement rate limiting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support and questions, please open an issue in the repository or contact the development team.
