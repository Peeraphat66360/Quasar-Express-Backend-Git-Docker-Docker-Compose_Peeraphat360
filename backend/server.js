const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// สร้าง logs directory ถ้ายังไม่มี
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// API Endpoint: /api/demo
app.get('/api/demo', (req, res) => {
  try {
    // ข้อมูลที่จะส่งกลับ
    const demoData = {
      message: 'สวัสดีจาก Backend API!',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      gitInfo: {
        description: 'ใช้ Git เพื่อควบคุมเวอร์ชัน',
        tip: 'สร้าง branch แยกสำหรับแต่ละ feature',
        bestPractice: 'Commit บ่อย ๆ ด้วย message ที่ชัดเจน'
      },
      dockerInfo: {
        description: 'ใช้ Docker สำหรับ containerization',
        tip: 'ใช้ docker-compose เพื่อรัน multi-container',
        benefit: 'รันได้เหมือนกันทุกเครื่อง'
      }
    };

    // บันทึก Log
    const logFile = path.join(logDir, 'access.log');
    const logEntry = `${new Date().toISOString()} - GET /api/demo - Success\n`;
    fs.appendFileSync(logFile, logEntry);

    // ส่ง Response
    res.json(demoData);

  } catch (error) {
    // บันทึก Error Log
    const logFile = path.join(logDir, 'error.log');
    const errorEntry = `${new Date().toISOString()} - Error: ${error.message}\n`;
    fs.appendFileSync(logFile, errorEntry);

    res.status(500).json({ 
      error: 'Internal Server Error',
      message: error.message 
    });
  }
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  const logFile = path.join(logDir, 'error.log');
  const errorEntry = `${new Date().toISOString()} - ${err.stack}\n`;
  fs.appendFileSync(logFile, errorEntry);

  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: 'Route not found' 
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📁 Logs directory: ${logDir}`);
});