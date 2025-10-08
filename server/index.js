const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { Server } = require('socket.io');
const http = require('http');
const path = require('path');
const fs = require('fs-extra');
const yauzl = require('yauzl');
const yazl = require('yazl');
const { v4: uuidv4 } = require('uuid');
const { convertProtractorToPlaywright } = require('./converter');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3001;

// Add graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});
const UPLOAD_DIR = path.join(__dirname, 'uploads');
const OUTPUT_DIR = path.join(__dirname, 'outputs');

// Ensure directories exist
fs.ensureDirSync(UPLOAD_DIR);
fs.ensureDirSync(OUTPUT_DIR);

// Middleware
app.use(cors());
app.use(express.json());

// Only serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
} else {
  // In development, just log that we're not serving static files
  console.log('🔧 Development mode: Not serving static files (Vite handles this)');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4();
    req.uploadId = uniqueId;
    cb(null, `${uniqueId}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/zip' || file.originalname.endsWith('.zip')) {
      cb(null, true);
    } else {
      cb(new Error('Only ZIP files are allowed'), false);
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Routes
app.post('/api/upload', upload.single('project'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const uploadId = req.uploadId;
    const filePath = req.file.path;
    
    res.json({ 
      uploadId, 
      message: 'File uploaded successfully',
      filename: req.file.originalname
    });

    // Start conversion process asynchronously
    convertProject(filePath, uploadId, io);
    
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/download/:uploadId', (req, res) => {
  const { uploadId } = req.params;
  const outputPath = path.join(OUTPUT_DIR, `${uploadId}-converted.zip`);
  
  if (fs.existsSync(outputPath)) {
    res.download(outputPath, 'converted-playwright-project.zip', (err) => {
      if (err) {
        console.error('Download error:', err);
        res.status(500).json({ error: 'Download failed' });
      }
    });
  } else {
    res.status(404).json({ error: 'Converted project not found' });
  }
});

app.get('/api/status/:uploadId', (req, res) => {
  const { uploadId } = req.params;
  const statusPath = path.join(OUTPUT_DIR, `${uploadId}-status.json`);
  
  if (fs.existsSync(statusPath)) {
    const status = fs.readJsonSync(statusPath);
    res.json(status);
  } else {
    res.status(404).json({ error: 'Status not found' });
  }
});

// Serve React app for all other routes (only in production)
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
} else {
  // In development, just return a message for non-API routes
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.json({ 
        message: 'Backend API server running. Frontend is at http://localhost:5173',
        availableEndpoints: [
          'GET /api/health',
          'POST /api/upload',
          'GET /api/status/:uploadId',
          'GET /api/download/:uploadId'
        ]
      });
    }
  });
}

// Conversion function
async function convertProject(filePath, uploadId, io) {
  const socket = io;
  const tempDir = path.join(UPLOAD_DIR, uploadId);
  const outputPath = path.join(OUTPUT_DIR, `${uploadId}-converted.zip`);
  const statusPath = path.join(OUTPUT_DIR, `${uploadId}-status.json`);

  try {
    // Update status
    fs.writeJsonSync(statusPath, { 
      status: 'extracting', 
      message: 'Extracting project files...',
      progress: 10
    });
    socket.emit('conversion-progress', { uploadId, status: 'extracting', progress: 10 });

    // Extract zip file
    await extractZip(filePath, tempDir);

    // Update status
    fs.writeJsonSync(statusPath, { 
      status: 'analyzing', 
      message: 'Analyzing Protractor project structure...',
      progress: 30
    });
    socket.emit('conversion-progress', { uploadId, status: 'analyzing', progress: 30 });

    // Analyze project structure
    const projectInfo = await analyzeProject(tempDir);

    // Update status
    fs.writeJsonSync(statusPath, { 
      status: 'converting', 
      message: 'Converting to Playwright...',
      progress: 50
    });
    socket.emit('conversion-progress', { uploadId, status: 'converting', progress: 50 });

    // Convert files
    const convertedFiles = await convertProtractorToPlaywright(tempDir, projectInfo);

    // Update status
    fs.writeJsonSync(statusPath, { 
      status: 'packaging', 
      message: 'Creating Playwright project package...',
      progress: 80
    });
    socket.emit('conversion-progress', { uploadId, status: 'packaging', progress: 80 });

    // Create output zip
    await createOutputZip(convertedFiles, outputPath);

    // Update status
    fs.writeJsonSync(statusPath, { 
      status: 'completed', 
      message: 'Conversion completed successfully!',
      progress: 100,
      downloadUrl: `/api/download/${uploadId}`
    });
    socket.emit('conversion-progress', { 
      uploadId, 
      status: 'completed', 
      progress: 100, 
      message: 'Conversion completed successfully!',
      downloadUrl: `/api/download/${uploadId}`
    });

    // Cleanup temp directory
    await fs.remove(tempDir);
    await fs.remove(filePath);

  } catch (error) {
    console.error('Conversion error:', error);
    fs.writeJsonSync(statusPath, { 
      status: 'error', 
      message: `Conversion failed: ${error.message}`,
      progress: 0
    });
    socket.emit('conversion-progress', { uploadId, status: 'error', message: error.message });
  }
}

// Helper functions
function extractZip(zipPath, extractTo) {
  return new Promise((resolve, reject) => {
    yauzl.open(zipPath, { lazyEntries: true }, (err, zipfile) => {
      if (err) return reject(err);

      zipfile.readEntry();
      zipfile.on('entry', (entry) => {
        if (/\/$/.test(entry.fileName)) {
          // Directory entry
          const dirPath = path.join(extractTo, entry.fileName);
          fs.ensureDirSync(dirPath);
          zipfile.readEntry();
        } else {
          // File entry
          zipfile.openReadStream(entry, (err, readStream) => {
            if (err) return reject(err);

            const filePath = path.join(extractTo, entry.fileName);
            fs.ensureDirSync(path.dirname(filePath));
            
            const writeStream = fs.createWriteStream(filePath);
            readStream.pipe(writeStream);
            
            writeStream.on('close', () => {
              zipfile.readEntry();
            });
          });
        }
      });

      zipfile.on('end', () => {
        resolve();
      });

      zipfile.on('error', reject);
    });
  });
}

async function analyzeProject(projectDir) {
  const files = await fs.readdir(projectDir, { recursive: true });
  const protractorFiles = files.filter(file => 
    file.endsWith('.js') || file.endsWith('.ts') || file === 'protractor.conf.js'
  );
  
  return {
    files: protractorFiles,
    hasConfig: protractorFiles.includes('protractor.conf.js'),
    testFiles: protractorFiles.filter(file => 
      file.includes('spec') || file.includes('test') || file.includes('e2e')
    )
  };
}

async function createOutputZip(files, outputPath) {
  return new Promise((resolve, reject) => {
    const zipfile = new yazl.ZipFile();
    
    files.forEach(file => {
      // Check if file exists before adding to zip
      if (fs.existsSync(file.path)) {
        zipfile.addFile(file.path, file.name);
      } else {
        console.warn(`File not found, skipping: ${file.path}`);
      }
    });
    
    zipfile.outputStream.pipe(fs.createWriteStream(outputPath));
    zipfile.end();
    
    zipfile.outputStream.on('close', resolve);
    zipfile.outputStream.on('error', reject);
  });
}

// Start server with error handling
server.listen(PORT, (err) => {
  if (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`✅ API endpoints available at http://localhost:${PORT}/api`);
});

// Handle server errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please kill the process using this port or use a different port.`);
    console.error('To kill processes on port 3001, run: taskkill /f /im node.exe');
  } else {
    console.error('❌ Server error:', err);
  }
  process.exit(1);
});
