import express from 'express';
import cors from 'cors';
import multer from 'multer';
import pg from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3005;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.pdf', '.doc', '.docx'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only PDF, DOC, DOCX allowed.'));
        }
    }
});

// PostgreSQL connection
const pool = new pg.Pool({
    host: '103.14.123.44',
    port: 5432,
    user: 'sql_developer',
    password: 'Dev@123',
    database: 'carrear_wb',
    options: '-c search_path=public',
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('✅ Connected to PostgreSQL database: carrear_wb');
        release();
    }
});

// API Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Submit career application
app.post('/api/careers/apply', upload.single('resume'), async (req, res) => {
    try {
        const { name, phone, sex, city, job } = req.body;
        const resumeFile = req.file;

        // Validate required fields
        if (!name || !phone || !sex || !city || !job) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: 'Resume is required'
            });
        }

        // Insert into database
        const query = `
      INSERT INTO career_applications (name, phone, sex, city, job_position, resume_filename, resume_path)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, created_at
    `;

        const values = [
            name,
            phone,
            sex,
            city,
            job,
            resumeFile.originalname,
            resumeFile.path
        ];

        const result = await pool.query(query, values);

        console.log(`✅ New application submitted: ${name} - ${job} (ID: ${result.rows[0].id})`);

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully!',
            data: {
                id: result.rows[0].id,
                created_at: result.rows[0].created_at
            }
        });

    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit application. Please try again.',
            error: error.message
        });
    }
});

// Get all applications (admin endpoint)
app.get('/api/careers/applications', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, name, phone, sex, city, job_position, resume_filename, resume_path, status, created_at FROM career_applications ORDER BY created_at DESC'
        );
        res.json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch applications',
            error: error.message
        });
    }
});

// View resume (opens in browser)
app.get('/api/careers/resume/view/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT resume_filename, resume_path FROM career_applications WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        const { resume_path, resume_filename } = result.rows[0];

        if (!resume_path || !fs.existsSync(resume_path)) {
            return res.status(404).json({ success: false, message: 'Resume file not found' });
        }

        const ext = path.extname(resume_filename).toLowerCase();
        let contentType = 'application/octet-stream';

        if (ext === '.pdf') {
            contentType = 'application/pdf';
        } else if (ext === '.doc') {
            contentType = 'application/msword';
        } else if (ext === '.docx') {
            contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        }

        res.setHeader('Content-Type', contentType);
        res.setHeader('Content-Disposition', `inline; filename="${resume_filename}"`);

        const fileStream = fs.createReadStream(resume_path);
        fileStream.pipe(res);
    } catch (error) {
        console.error('Error viewing resume:', error);
        res.status(500).json({ success: false, message: 'Failed to view resume' });
    }
});

// Download resume
app.get('/api/careers/resume/download/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT resume_filename, resume_path FROM career_applications WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        const { resume_path, resume_filename } = result.rows[0];

        if (!resume_path || !fs.existsSync(resume_path)) {
            return res.status(404).json({ success: false, message: 'Resume file not found' });
        }

        res.setHeader('Content-Disposition', `attachment; filename="${resume_filename}"`);

        const fileStream = fs.createReadStream(resume_path);
        fileStream.pipe(res);
    } catch (error) {
        console.error('Error downloading resume:', error);
        res.status(500).json({ success: false, message: 'Failed to download resume' });
    }
});

// Serve static files from the frontend
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Update application status
app.patch('/api/careers/applications/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ success: false, message: 'Status is required' });
        }

        const query = 'UPDATE career_applications SET status = $1 WHERE id = $2 RETURNING *';
        const result = await pool.query(query, [status, id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        res.json({
            success: true,
            message: 'Status updated successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error updating status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update status',
            error: error.message
        });
    }
});

// Delete application
app.delete('/api/careers/applications/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // First get the file path to delete the resume file
        const getFileResult = await pool.query('SELECT resume_path FROM career_applications WHERE id = $1', [id]);

        if (getFileResult.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        const resumePath = getFileResult.rows[0].resume_path;

        // Delete from database
        await pool.query('DELETE FROM career_applications WHERE id = $1', [id]);

        // Delete file if it exists
        if (resumePath && fs.existsSync(resumePath)) {
            fs.unlinkSync(resumePath);
        }

        res.json({
            success: true,
            message: 'Application deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting application:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete application',
            error: error.message
        });
    }
});

// Catch-all route to serve the frontend for any other requests
app.get('*', (req, res) => {
    // Skip if it's an API route or if the file exists in dist
    if (!req.path.startsWith('/api')) {
        res.sendFile(path.join(distPath, 'index.html'));
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Career API server running on http://localhost:${PORT}`);
});

