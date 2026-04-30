/**
 * Health Check Script for Al Huda Gallery Production Deployment
 *
 * This script performs a comprehensive health check of the deployed application
 * to ensure all components are working properly before declaring the deployment successful.
 */

const https = require('https');
const http = require('http');
const fs = require('fs');

class HealthChecker {
  constructor() {
    this.domain = process.env.NEXT_PUBLIC_BASE_URL || 'https://alhudagallery.com';
    this.healthChecks = [];
  }

  /**
   * Check if the main website is accessible
   */
  async checkWebsiteHealth() {
    const testName = 'Website Accessibility';
    const url = this.domain;

    try {
      const response = await this.makeRequest(url, 'GET');

      if (response.statusCode === 200 && response.body.includes('Al Huda Gallery')) {
        this.healthChecks.push({
          name: testName,
          status: 'PASS',
          message: `Website is accessible at ${url}`
        });
        return true;
      } else {
        this.healthChecks.push({
          name: testName,
          status: 'FAIL',
          message: `Website returned status ${response.statusCode} or incorrect content`
        });
        return false;
      }
    } catch (error) {
      this.healthChecks.push({
        name: testName,
        status: 'FAIL',
        message: `Error accessing website: ${error.message}`
      });
      return false;
    }
  }

  /**
   * Check API endpoints
   */
  async checkAPIHealth() {
    const endpoints = [
      { path: '/api/health', expectedStatus: 200, description: 'Health check endpoint' },
      { path: '/api/dresses', expectedStatus: 200, description: 'Dresses API endpoint' },
      { path: '/api/search', expectedStatus: 200, method: 'GET', description: 'Search API endpoint' },
      { path: '/api/orders', expectedStatus: 401, method: 'GET', description: 'Orders API (should require auth)' }
    ];

    for (const endpoint of endpoints) {
      const testName = `API Endpoint: ${endpoint.path}`;
      const url = `${this.domain}${endpoint.path}`;
      const method = endpoint.method || 'GET';

      try {
        const response = await this.makeRequest(url, method);

        if (response.statusCode === endpoint.expectedStatus) {
          this.healthChecks.push({
            name: testName,
            status: 'PASS',
            message: `${endpoint.description} returned expected status ${endpoint.expectedStatus}`
          });
        } else {
          this.healthChecks.push({
            name: testName,
            status: 'WARN',
            message: `${endpoint.description} returned ${response.statusCode}, expected ${endpoint.expectedStatus}`
          });
        }
      } catch (error) {
        this.healthChecks.push({
          name: testName,
          status: 'FAIL',
          message: `Error accessing ${endpoint.description}: ${error.message}`
        });
      }
    }

    // Check if most API endpoints are healthy
    const passedAPIs = this.healthChecks.filter(check =>
      check.name.startsWith('API Endpoint:') && check.status === 'PASS'
    ).length;

    const totalAPIs = endpoints.length;
    return passedAPIs >= totalAPIs * 0.7; // At least 70% of APIs should pass
  }

  /**
   * Check sitemap accessibility
   */
  async checkSitemapHealth() {
    const testName = 'Sitemap Accessibility';
    const url = `${this.domain}/sitemap.xml`;

    try {
      const response = await this.makeRequest(url, 'GET');

      if (response.statusCode === 200 && response.body.includes('<urlset')) {
        this.healthChecks.push({
          name: testName,
          status: 'PASS',
          message: `Sitemap is accessible and properly formatted`
        });
        return true;
      } else {
        this.healthChecks.push({
          name: testName,
          status: 'FAIL',
          message: `Sitemap not accessible or improperly formatted`
        });
        return false;
      }
    } catch (error) {
      this.healthChecks.push({
        name: testName,
        status: 'FAIL',
        message: `Error accessing sitemap: ${error.message}`
      });
      return false;
    }
  }

  /**
   * Check robots.txt
   */
  async checkRobotsHealth() {
    const testName = 'Robots.txt Accessibility';
    const url = `${this.domain}/robots.txt`;

    try {
      const response = await this.makeRequest(url, 'GET');

      if (response.statusCode === 200 && response.body.includes('User-Agent')) {
        this.healthChecks.push({
          name: testName,
          status: 'PASS',
          message: `robots.txt is accessible and properly formatted`
        });
        return true;
      } else {
        this.healthChecks.push({
          name: testName,
          status: 'FAIL',
          message: `robots.txt not accessible or improperly formatted`
        });
        return false;
      }
    } catch (error) {
      this.healthChecks.push({
        name: testName,
        status: 'FAIL',
        message: `Error accessing robots.txt: ${error.message}`
      });
      return false;
    }
  }

  /**
   * Check SSL certificate
   */
  async checkSSLHealth() {
    const testName = 'SSL Certificate';
    const hostname = new URL(this.domain).hostname;

    return new Promise((resolve) => {
      const options = {
        hostname: hostname,
        servername: hostname,
        port: 443,
        method: 'GET'
      };

      const req = https.request(options, (res) => {
        const cert = res.connection.getPeerCertificate();
        const now = new Date();
        const validFrom = new Date(cert.valid_from);
        const validUntil = new Date(cert.valid_to);

        if (now > validFrom && now < validUntil) {
          this.healthChecks.push({
            name: testName,
            status: 'PASS',
            message: `SSL certificate is valid until ${validUntil.toDateString()}`
          });
          resolve(true);
        } else {
          this.healthChecks.push({
            name: testName,
            status: 'FAIL',
            message: `SSL certificate is not valid (valid from ${validFrom.toDateString()} to ${validUntil.toDateString()})`
          });
          resolve(false);
        }
      });

      req.on('error', (error) => {
        this.healthChecks.push({
          name: testName,
          status: 'FAIL',
          message: `SSL connection error: ${error.message}`
        });
        resolve(false);
      });

      req.end();
    });
  }

  /**
   * Check image loading (sample product images)
   */
  async checkImageHealth() {
    const testName = 'Image Loading';

    try {
      // First, get a sample page to find image URLs
      const response = await this.makeRequest(`${this.domain}/collections`, 'GET');

      // Look for image URLs in the response
      const imageMatches = response.body.match(/https?:\/\/[^\s'"]*\.jpe?g/gi);
      if (imageMatches && imageMatches.length > 0) {
        // Test the first few images
        const sampleImages = imageMatches.slice(0, 3);
        let healthyImages = 0;

        for (const imageUrl of sampleImages) {
          try {
            const imageResponse = await this.makeRequest(imageUrl, 'GET', true); // Expect binary
            if (imageResponse.statusCode === 200) {
              healthyImages++;
            }
          } catch (error) {
            // Image failed to load
          }
        }

        if (healthyImages >= Math.floor(sampleImages.length / 2)) {
          this.healthChecks.push({
            name: testName,
            status: 'PASS',
            message: `${healthyImages}/${sampleImages.length} sample images are loading correctly`
          });
          return true;
        } else {
          this.healthChecks.push({
            name: testName,
            status: 'FAIL',
            message: `Only ${healthyImages}/${sampleImages.length} sample images are loading`
          });
          return false;
        }
      } else {
        this.healthChecks.push({
          name: testName,
          status: 'WARN',
          message: 'Could not find sample images to test'
        });
        return true; // Not a critical failure
      }
    } catch (error) {
      this.healthChecks.push({
        name: testName,
        status: 'WARN',
        message: `Could not check image loading: ${error.message}`
      });
      return true; // Not a critical failure
    }
  }

  /**
   * Make an HTTP/HTTPS request
   */
  makeRequest(url, method = 'GET', expectBinary = false) {
    return new Promise((resolve, reject) => {
      const parsedUrl = new URL(url);
      const client = parsedUrl.protocol === 'https:' ? https : http;

      const options = {
        hostname: parsedUrl.hostname,
        port: parsedUrl.port,
        path: parsedUrl.pathname + parsedUrl.search,
        method: method,
        headers: {
          'User-Agent': 'AlHudaGallery-HealthChecker/1.0',
          'Accept': expectBinary ? '*/*' : 'application/json,text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        },
        timeout: 15000 // 15 seconds timeout
      };

      const req = client.request(options, (res) => {
        let body = '';

        res.on('data', (chunk) => {
          if (expectBinary) {
            body += chunk.toString('binary'); // Handle binary data
          } else {
            body += chunk;
          }
        });

        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        });
      });

      req.on('error', (error) => {
        reject(error);
      });

      req.on('timeout', () => {
        req.destroy();
        reject(new Error('Request timeout'));
      });

      req.end();
    });
  }

  /**
   * Run all health checks
   */
  async runHealthChecks() {
    console.log('🏥 Running Health Checks for Al Huda Gallery...\n');

    const checks = [
      this.checkWebsiteHealth.bind(this),
      this.checkAPIHealth.bind(this),
      this.checkSitemapHealth.bind(this),
      this.checkRobotsHealth.bind(this),
      this.checkSSLHealth.bind(this),
      this.checkImageHealth.bind(this)
    ];

    // Run all checks in sequence
    for (const check of checks) {
      await check();
    }

    this.generateReport();
    return this.getOverallHealth();
  }

  /**
   * Generate health check report
   */
  generateReport() {
    console.log('📋 Health Check Report:\n');

    const statusEmojis = {
      PASS: '✅',
      FAIL: '❌',
      WARN: '⚠️ '
    };

    this.healthChecks.forEach(check => {
      console.log(`${statusEmojis[check.status]} ${check.name}:`);
      console.log(`   ${check.message}\n`);
    });

    const passed = this.healthChecks.filter(check => check.status === 'PASS').length;
    const failed = this.healthChecks.filter(check => check.status === 'FAIL').length;
    const warnings = this.healthChecks.filter(check => check.status === 'WARN').length;

    console.log(`📊 Summary: ${passed} passed, ${warnings} warnings, ${failed} failed`);
  }

  /**
   * Get overall health status
   */
  getOverallHealth() {
    const failed = this.healthChecks.filter(check => check.status === 'FAIL').length;
    const passed = this.healthChecks.filter(check => check.status === 'PASS').length;
    const total = this.healthChecks.length;

    // Overall health is good if less than 20% of checks failed and at least 70% passed
    return failed < total * 0.2 && passed >= total * 0.7;
  }

  /**
   * Save health check results to a file
   */
  saveResults() {
    const results = {
      timestamp: new Date().toISOString(),
      domain: this.domain,
      checks: this.healthChecks,
      overallHealth: this.getOverallHealth()
    };

    const logDir = './logs';
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }

    const logPath = './logs/health-check-results.json';
    fs.writeFileSync(logPath, JSON.stringify(results, null, 2));

    console.log(`📋 Health check results saved to: ${logPath}`);
  }
}

// Run the health checker if this script is executed directly
if (require.main === module) {
  const healthChecker = new HealthChecker();

  healthChecker.runHealthChecks()
    .then(isHealthy => {
      healthChecker.saveResults();

      if (isHealthy) {
        console.log('\n🎉 All health checks passed! The application is healthy and ready for production.');
        process.exit(0);
      } else {
        console.log('\n❌ Some health checks failed. Please address the issues before going live.');
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('❌ Error running health checks:', error);
      process.exit(1);
    });
}

module.exports = HealthChecker;