import app from './app.js';
import { config } from './config/index.js';
import { verifyTransporter } from './config/mailer.js';

const PORT = config.port;

app.listen(PORT, async () => {
  console.log(`[Fatima Clinic API] Running on port ${PORT}`);
  console.log(`[Fatima Clinic API] Tagline: ${config.clinic.tagline}`);
  console.log(`[Fatima Clinic API] Health: http://localhost:${PORT}/api/health`);
  console.log(`[Fatima Clinic API] Email Endpoints:`);
  console.log(`  - POST http://localhost:${PORT}/api/email/appointment`);
  console.log(`  - POST http://localhost:${PORT}/api/email/enquiry`);
  
  // Verify Google Gmail SMTP Transporter connection
  await verifyTransporter();
});
