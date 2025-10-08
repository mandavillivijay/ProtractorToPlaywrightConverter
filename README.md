# Protractor to Playwright Converter

A full-stack web application that converts Protractor test automation projects to Playwright framework. This tool helps teams migrate their existing Protractor test suites to the modern Playwright testing framework.

## 🚀 Features

- **Drag & Drop Upload**: Easy file upload interface for Protractor projects
- **Real-time Conversion**: Live progress tracking with Socket.io
- **Comprehensive Conversion**: Converts locators, actions, configurations, and test structure
- **Side-by-side Comparison**: View original and converted code
- **Download Ready**: Get converted Playwright project as a ZIP file
- **Modern UI**: Built with React, Vite, and Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.io Client** - Real-time communication
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Socket.io** - Real-time bidirectional communication
- **Multer** - File upload handling
- **fs-extra** - Enhanced file system operations

## 📦 What Gets Converted

- ✅ **Element Locators**: `by.css()`, `by.id()`, `by.xpath()` → `page.locator()`
- ✅ **Browser Actions**: `browser.get()`, `browser.navigate()` → `page.goto()`
- ✅ **Test Structure**: `describe()`, `it()` blocks with proper Playwright syntax
- ✅ **Configuration**: `protractor.conf.js` → `playwright.config.js`
- ✅ **Package Dependencies**: Generates `package.json` with Playwright dependencies
- ✅ **Page Object Model**: Converts POM structure to Playwright patterns

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd protractor-to-playwright-converter
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Start the application**
   ```bash
   # From project root
   npm run dev
   ```

   Or use the provided scripts:
   ```bash
   # Windows
   start-servers.bat
   
   # Linux/Mac
   chmod +x start-servers.sh
   ./start-servers.sh
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## 📖 Usage

1. **Upload Project**: Drag and drop your Protractor project ZIP file
2. **Monitor Progress**: Watch real-time conversion progress
3. **Review Changes**: Compare original and converted code
4. **Download Result**: Get your converted Playwright project

## 🔧 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build frontend for production
- `npm run start` - Start production server
- `npm run kill` - Kill all Node processes

### Server
- `npm run dev` - Start development server
- `npm start` - Start production server

### Client
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📁 Project Structure

```
protractor-to-playwright-converter/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── public/             # Static assets
│   └── package.json
├── server/                 # Node.js backend
│   ├── uploads/            # Temporary upload storage
│   ├── outputs/            # Converted project storage
│   ├── index.js            # Main server file
│   ├── converter.js        # Conversion logic
│   └── package.json
├── example-protractor-project/  # Sample project for testing
├── start-servers.bat       # Windows startup script
├── start-servers.sh        # Linux/Mac startup script
├── stop-project.bat        # Windows stop script
├── stop-project.sh         # Linux/Mac stop script
└── README.md
```

## 🔄 Conversion Process

1. **Upload**: ZIP file is uploaded and extracted
2. **Analysis**: Project structure is analyzed
3. **Conversion**: Files are converted using transformation rules
4. **Generation**: New Playwright files are created
5. **Packaging**: Converted project is zipped for download

## 🧪 Testing

The project includes an example Protractor project for testing:
- Located in `example-protractor-project/`
- Contains sample test files, page objects, and configuration
- Use this to test the conversion functionality

## 🚀 Deployment

### Development
- Frontend runs on Vite dev server (port 5173)
- Backend runs on Express server (port 3001)
- Hot reload enabled for both

### Production
1. Build the frontend: `npm run build`
2. Set `NODE_ENV=production`
3. Start the server: `npm start`
4. Server will serve both API and static files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes on ports 3001 and 5173
   npm run kill
   ```

2. **Dependencies not installed**
   ```bash
   # Reinstall all dependencies
   npm install
   cd server && npm install
   cd ../client && npm install
   ```

3. **Download not working**
   - Check browser console for errors
   - Ensure backend is running on port 3001
   - Verify conversion completed successfully

### Getting Help

- Check the browser console for frontend errors
- Check the terminal for backend errors
- Ensure all dependencies are installed
- Verify Node.js version compatibility

## 🎯 Roadmap

- [ ] Support for more test frameworks (Selenium, Cypress)
- [ ] Advanced conversion rules configuration
- [ ] Batch conversion of multiple projects
- [ ] Integration with CI/CD pipelines
- [ ] Cloud deployment options

---

**Happy Converting! 🎉**