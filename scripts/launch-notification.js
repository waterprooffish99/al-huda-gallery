/**
 * Launch Notification Script for Al Huda Gallery
 *
 * This script pings the developer on WhatsApp once the production build is live and healthy.
 * It checks the health of the deployed application and sends a notification via WhatsApp API.
 */

const https = require('https');
const http = require('http');
const { exec } = require('child_process');
const fs = require('fs');

class LaunchNotifier {
  constructor() {
    this.domain = process.env.NEXT_PUBLIC_BASE_URL || 'https://alhudagallery.com';
    this.whatsappNumber = process.env.WHATSAPP_NOTIFICATION_NUMBER; // Developer's WhatsApp number
    this.whatsappAccessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    this.whatsappPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  }

  /**
   * Check if the application is healthy by making HTTP requests to key endpoints
   */
  async checkHealth() {
    console.log('🔍 Checking application health...\n');

    const endpoints = [
      { path: '/', method: 'GET' },
      { path: '/api/health', method: 'GET' },
      { path: '/collections', method: 'GET' },
      { path: '/api/dresses', method: 'GET' }
    ];

    const results = [];

    for (const endpoint of endpoints) {
      const url = `${this.domain}${endpoint.path}`;
      const isHealthy = await this.checkEndpointHealth(url, endpoint.method);
      results.push({ url, isHealthy });

      if (isHealthy) {
        console.log(`✅ ${url} - HEALTHY`);
      } else {
        console.log(`❌ ${url} - UNHEALTHY`);
      }
    }

    // Overall health is true if all endpoints are healthy
    const overallHealthy = results.every(result => result.isHealthy);

    console.log(`\n📊 Health Check Summary: ${results.filter(r => r.isHealthy).length}/${results.length} endpoints healthy`);

    return overallHealthy;
  }

  /**
   * Check the health of a specific endpoint
   */
  checkEndpointHealth(url, method = 'GET') {
    return new Promise((resolve) => {
      const parsedUrl = new URL(url);
      const client = parsedUrl.protocol === 'https:' ? https : http;

      const options = {
        hostname: parsedUrl.hostname,
        port: parsedUrl.port,
        path: parsedUrl.pathname + parsedUrl.search,
        method: method,
        headers: {
          'User-Agent': 'AlHudaGallery-Launch-Checker/1.0',
          'Accept': 'application/json,text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        },
        timeout: 10000 // 10 seconds timeout
      };

      const req = client.request(options, (res) => {
        const isHealthy = res.statusCode >= 200 && res.statusCode < 400;
        resolve(isHealthy);
      });

      req.on('error', (error) => {
        console.error(`Error checking ${url}:`, error.message);
        resolve(false);
      });

      req.on('timeout', () => {
        console.error(`Timeout checking ${url}`);
        req.destroy();
        resolve(false);
      });

      req.end();
    });
  }

  /**
   * Send WhatsApp notification using the WhatsApp Business API
   */
  async sendWhatsAppNotification() {
    if (!this.whatsappNumber || !this.whatsappAccessToken || !this.whatsappPhoneId) {
      console.log('⚠️ WhatsApp notification skipped: Missing required environment variables');
      console.log('   Required: WHATSAPP_NOTIFICATION_NUMBER, WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID');
      return false;
    }

    const message = {
      messaging_product: 'whatsapp',
      to: this.whatsappNumber,
      type: 'template',
      template: {
        name: 'launch_notification', // Custom template name
        language: {
          code: 'en_US'
        },
        components: [
          {
            type: 'body',
            parameters: [
              {
                type: 'text',
                text: this.domain
              },
              {
                type: 'text',
                text: new Date().toISOString().split('T')[0] // Current date
              }
            ]
          }
        ]
      }
    };

    try {
      const response = await fetch(
        `https://graph.facebook.com/v17.0/${this.whatsappPhoneId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.whatsappAccessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(message)
        }
      );

      if (response.ok) {
        console.log('✅ WhatsApp notification sent successfully!');
        return true;
      } else {
        const errorData = await response.json();
        console.error('❌ Failed to send WhatsApp notification:', errorData);
        return false;
      }
    } catch (error) {
      console.error('❌ Error sending WhatsApp notification:', error);
      return false;
    }
  }

  /**
   * Alternative notification method using system notification (fallback)
   */
  sendSystemNotification() {
    const message = `🎉 Al Huda Gallery is now LIVE at ${this.domain}!`;

    // Try different notification methods based on OS
    if (process.platform === 'darwin') { // macOS
      exec(`osascript -e 'display notification "${message}" with title "Al Huda Gallery Deployed"'`);
    } else if (process.platform === 'linux') { // Linux
      exec(`notify-send "Al Huda Gallery Deployed" "${message}"`);
    } else { // Windows
      exec(`msg %USERNAME% "Al Huda Gallery is now LIVE at ${this.domain}!"`);
    }

    console.log('🔔 System notification sent as fallback');
  }

  /**
   * Main method to run the launch notification process
   */
  async run() {
    console.log('🚀 Launch Notification Script Started');
    console.log(`🌐 Checking health of: ${this.domain}\n`);

    try {
      // First, check if the application is healthy
      const isHealthy = await this.checkHealth();

      if (!isHealthy) {
        console.log('\n❌ Application is not healthy. Cannot proceed with launch notification.');
        return false;
      }

      console.log('\n✅ Application is healthy! Sending launch notification...\n');

      // Send WhatsApp notification
      const whatsappSent = await this.sendWhatsAppNotification();

      if (!whatsappSent) {
        console.log('\n⚠️ WhatsApp notification failed, sending system notification as fallback...');
        this.sendSystemNotification();
      }

      // Log the successful deployment
      const logEntry = {
        timestamp: new Date().toISOString(),
        domain: this.domain,
        status: 'LIVE',
        notification_sent: whatsappSent
      };

      // Append to a deployment log file
      const logPath = './logs/deployment-log.json';
      const logDir = './logs';

      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }

      let logs = [];
      if (fs.existsSync(logPath)) {
        logs = JSON.parse(fs.readFileSync(logPath, 'utf8'));
      }

      logs.push(logEntry);
      fs.writeFileSync(logPath, JSON.stringify(logs, null, 2));

      console.log('\n🎉 Launch notification process completed successfully!');
      console.log(`📋 Deployment logged to: ${logPath}`);

      return true;
    } catch (error) {
      console.error('❌ Error in launch notification process:', error);
      return false;
    }
  }
}

// Run the notifier if this script is executed directly
if (require.main === module) {
  const notifier = new LaunchNotifier();

  notifier.run()
    .then(success => {
      if (success) {
        console.log('\n✅ Launch notification completed successfully!');
        process.exit(0);
      } else {
        console.log('\n❌ Launch notification process failed!');
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('❌ Launch notification process failed with error:', error);
      process.exit(1);
    });
}

module.exports = LaunchNotifier;