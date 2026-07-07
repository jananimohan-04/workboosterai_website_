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
    database: 'dhi',
    options: '-c search_path=public',
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('✅ Connected to PostgreSQL database: dhi');
        release();
    }
});

// API Routes

// URL rewriting middleware to handle Nginx proxy prefix stripping
app.use((req, res, next) => {
    if (!req.url.startsWith('/api') && (
        req.url.startsWith('/leads') || 
        req.url.startsWith('/careers') || 
        req.url.startsWith('/health')
    )) {
        req.url = '/api' + req.url;
    }
    next();
});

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

// ==========================================
// AI AUTOMATION AUDIT LEADS ENDPOINTS
// ==========================================

// Submit AI Automation Audit Lead
app.post('/api/leads/submit', async (req, res) => {
    try {
        const {
            fullName,
            companyName,
            mobileNumber,
            employeeCount,
            monthlyRevenue,
            repetitiveProcess,
            hoursSpent,
            willingToInvest,
            processDescription,
            utmSource,
            utmMedium,
            utmCampaign,
            landingPageUrl
        } = req.body;

        // Basic validation
        if (!fullName || !companyName || !mobileNumber || !employeeCount || !repetitiveProcess || !willingToInvest) {
            return res.status(400).json({ success: false, message: 'All required fields must be filled' });
        }

        // Get IP Address
        const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

        const query = `
            INSERT INTO public.automation_leads 
            (full_name, company_name, mobile_number, employee_count, monthly_revenue, repetitive_process, hours_spent, willing_to_invest, process_description, status, ip_address, utm_source, utm_medium, utm_campaign, landing_page_url)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
            RETURNING id, created_at;
        `;

        const values = [
            fullName,
            companyName,
            mobileNumber,
            employeeCount,
            monthlyRevenue || 'N/A',
            repetitiveProcess,
            hoursSpent || 'N/A',
            willingToInvest,
            processDescription || 'N/A',
            'New',
            ipAddress,
            utmSource || null,
            utmMedium || null,
            utmCampaign || null,
            landingPageUrl || null
        ];

        const result = await pool.query(query, values);
        const newLeadId = result.rows[0].id;

        console.log(`✅ New Lead Submitted (ID: ${newLeadId}): ${fullName} from ${companyName}`);

        // --- Notifications ---
        
        // 1. Email Notification Simulation (sales@workbooster.ai)
        console.log(`📧 [EMAIL NOTIFICATION SENT to sales@workbooster.ai]`);
        console.log(`   Subject: New AI Automation Audit Lead - ${companyName}`);
        console.log(`   Lead Details:`);
        console.log(`   - Name: ${fullName}`);
        console.log(`   - Mobile: ${mobileNumber}`);
        console.log(`   - Repetitive Process: ${repetitiveProcess} (${hoursSpent}/week)`);
        console.log(`   - Willing to Invest: ${willingToInvest}`);
        console.log(`   - Description: ${processDescription}`);

        // 2. WhatsApp Notification Simulation
        console.log(`💬 [WHATSAPP NOTIFICATION SENT TO SALES TEAM]`);
        console.log(`   Message: 🔥 New Lead! ${fullName} from ${companyName} (${mobileNumber}) wants an AI Audit for ${repetitiveProcess}. Willing to invest: ${willingToInvest}.`);

        res.status(201).json({
            success: true,
            message: 'Lead submitted successfully!',
            data: {
                id: newLeadId,
                created_at: result.rows[0].created_at
            }
        });

    } catch (error) {
        console.error('Error submitting lead:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit lead. Please try again.',
            error: error.message
        });
    }
});

// Get all AI Automation Leads (with search & status filters)
app.get('/api/leads/list', async (req, res) => {
    try {
        const { search, status } = req.query;
        let query = 'SELECT * FROM public.automation_leads';
        const values = [];
        const conditions = [];

        if (search) {
            values.push(`%${search}%`);
            conditions.push(`(full_name ILIKE $${values.length} OR company_name ILIKE $${values.length} OR mobile_number ILIKE $${values.length})`);
        }

        if (status) {
            values.push(status);
            conditions.push(`status = $${values.length}`);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY created_at DESC';

        const result = await pool.query(query, values);
        res.json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        console.error('Error fetching leads:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch leads',
            error: error.message
        });
    }
});

// Update AI Lead Status
app.patch('/api/leads/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ success: false, message: 'Status is required' });
        }

        const query = 'UPDATE public.automation_leads SET status = $1 WHERE id = $2 RETURNING *';
        const result = await pool.query(query, [status, id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        res.json({
            success: true,
            message: 'Lead status updated successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error updating lead status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update lead status',
            error: error.message
        });
    }
});

// Delete AI Lead
app.delete('/api/leads/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM public.automation_leads WHERE id = $1 RETURNING *';
        const result = await pool.query(query, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        res.json({
            success: true,
            message: 'Lead deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting lead:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete lead',
            error: error.message
        });
    }
});

// Update Lead Details
app.patch('/api/leads/:id/details', async (req, res) => {
    try {
        const { id } = req.params;
        const {
            fullName,
            companyName,
            mobileNumber,
            employeeCount,
            monthlyRevenue,
            repetitiveProcess,
            hoursSpent,
            willingToInvest,
            processDescription
        } = req.body;

        const query = `
            UPDATE public.automation_leads 
            SET full_name = $1, company_name = $2, mobile_number = $3, 
                employee_count = $4, monthly_revenue = $5, repetitive_process = $6, 
                hours_spent = $7, willing_to_invest = $8, process_description = $9
            WHERE id = $10 
            RETURNING *;
        `;
        const values = [
            fullName, companyName, mobileNumber, 
            employeeCount, monthlyRevenue, repetitiveProcess, 
            hoursSpent, willingToInvest, processDescription,
            id
        ];

        const result = await pool.query(query, values);
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        res.json({
            success: true,
            message: 'Lead details updated successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error updating lead details:', error);
        res.status(500).json({ success: false, message: 'Failed to update lead details', error: error.message });
    }
});

// Assign Lead
app.patch('/api/leads/:id/assign', async (req, res) => {
    try {
        const { id } = req.params;
        const { assignedTo } = req.body;

        const query = 'UPDATE public.automation_leads SET assigned_to = $1 WHERE id = $2 RETURNING *';
        const result = await pool.query(query, [assignedTo || 'Unassigned', id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        res.json({
            success: true,
            message: 'Lead assignment updated',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error assigning lead:', error);
        res.status(500).json({ success: false, message: 'Failed to assign lead', error: error.message });
    }
});

// Update Followup Info
app.patch('/api/leads/:id/followup', async (req, res) => {
    try {
        const { id } = req.params;
        const { nextFollowupDate, followupNotes, reminderStatus } = req.body;

        const query = `
            UPDATE public.automation_leads 
            SET next_followup_date = $1, followup_notes = $2, reminder_status = $3
            WHERE id = $4 
            RETURNING *;
        `;
        const result = await pool.query(query, [
            nextFollowupDate || null, 
            followupNotes || null, 
            reminderStatus || 'Pending', 
            id
        ]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        res.json({
            success: true,
            message: 'Lead follow-up updated',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error updating follow-up:', error);
        res.status(500).json({ success: false, message: 'Failed to update follow-up', error: error.message });
    }
});

// Add Lead Activity Log
app.post('/api/leads/:id/activities', async (req, res) => {
    try {
        const { id } = req.params;
        const { type, note } = req.body;

        if (!type || !note) {
            return res.status(400).json({ success: false, message: 'Activity type and note are required' });
        }

        const fetchQuery = 'SELECT activities FROM public.automation_leads WHERE id = $1';
        const fetchRes = await pool.query(fetchQuery, [id]);

        if (fetchRes.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        let activities = fetchRes.rows[0].activities;
        if (!Array.isArray(activities)) {
            activities = [];
        }

        const newActivity = {
            timestamp: new Date().toISOString(),
            type,
            note
        };

        activities.push(newActivity);

        const updateQuery = 'UPDATE public.automation_leads SET activities = $1 WHERE id = $2 RETURNING *';
        const result = await pool.query(updateQuery, [JSON.stringify(activities), id]);

        res.json({
            success: true,
            message: 'Activity log entry created',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error adding activity log:', error);
        res.status(500).json({ success: false, message: 'Failed to add activity log', error: error.message });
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

