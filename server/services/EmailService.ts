import nodemailer from 'nodemailer';
import { logger } from '../config/logger.js';

interface JobMatch {
  title: string;
  company: string;
  location: string;
  url: string;
  summary: string;
  relevance_score: number;
}

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendJobMatches(contact: any, jobMatches: JobMatch[]): Promise<void> {
    try {
      const htmlContent = this.generateJobMatchEmail(contact, jobMatches);
      
      const mailOptions = {
        from: process.env.FROM_EMAIL || 'noreply@aisolutionpro.com',
        to: contact.email,
        subject: `Your AI solution results from AiSolutionPro — ${jobMatches.length} top matches`,
        html: htmlContent,
      };

      await this.transporter.sendMail(mailOptions);
      logger.info(`Job matches email sent to ${contact.email}`);
      
    } catch (error) {
      logger.error('Error sending job matches email:', error);
      throw error;
    }
  }

  private generateJobMatchEmail(contact: any, jobMatches: JobMatch[]): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Your AI Solution Results</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; background: #f4f4f4; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 0 20px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #C9A34B 0%, #996F2B 100%); color: white; padding: 30px; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; }
          .content { padding: 30px; }
          .job-match { border: 1px solid #eee; border-radius: 8px; padding: 20px; margin-bottom: 20px; transition: transform 0.2s; }
          .job-match:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
          .job-title { font-size: 18px; font-weight: bold; color: #C9A34B; margin-bottom: 8px; }
          .job-company { font-weight: bold; color: #333; margin-bottom: 5px; }
          .job-location { color: #666; font-size: 14px; margin-bottom: 10px; }
          .job-summary { color: #555; margin-bottom: 15px; }
          .job-link { background: #C9A34B; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; }
          .footer { background: #f8f8f8; padding: 20px; text-align: center; color: #666; font-size: 14px; }
          .relevance { background: #e8f4f8; color: #2c5aa0; padding: 3px 8px; border-radius: 12px; font-size: 12px; float: right; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 Your AI Solution Results</h1>
            <p>We found ${jobMatches.length} matches for ${contact.job_title}</p>
          </div>
          
          <div class="content">
            <p>Hi <strong>${contact.name}</strong>,</p>
            
            <p>Great news! Our AI has analyzed your preferences and found <strong>${jobMatches.length} relevant opportunities</strong> that match your criteria. Here are the top results:</p>
            
            ${jobMatches.map((job, index) => `
              <div class="job-match">
                <div class="relevance">${Math.round(job.relevance_score * 100)}% match</div>
                <div class="job-title">${index + 1}. ${job.title}</div>
                <div class="job-company">${job.company}</div>
                <div class="job-location">📍 ${job.location}</div>
                <div class="job-summary">${job.summary}</div>
                <a href="${job.url}" class="job-link" target="_blank">View Details →</a>
              </div>
            `).join('')}
            
            <div style="background: #f0f8ff; padding: 20px; border-radius: 8px; margin-top: 30px;">
              <h3 style="color: #2c5aa0; margin-top: 0;">What's Next?</h3>
              <ul style="margin-bottom: 0;">
                <li>Review each opportunity carefully</li>
                <li>Tailor your application for the best matches</li>
                <li>Follow up if you don't hear back within a week</li>
                <li>Our system will continue searching for new matches</li>
              </ul>
            </div>
            
            <p style="margin-top: 20px;">Need help with your applications or want to refine your search criteria? Simply reply to this email and our team will assist you.</p>
            
            <p><strong>Best of luck with your search!</strong><br>
            The AiSolutionPro Team</p>
          </div>
          
          <div class="footer">
            <p>This email was sent to ${contact.email} because you requested AI solution services from AiSolutionPro.</p>
            <p>© 2024 AiSolutionPro. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}
