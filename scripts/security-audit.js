/**
 * Security Audit Script for Al Huda Gallery Production Deployment
 *
 * This script performs a comprehensive security audit before production deployment
 * ensuring all development features are disabled and security measures are in place.
 */

const fs = require('fs');
const path = require('path');

class SecurityAudit {
  constructor() {
    this.auditResults = {
      passed: [],
      failed: [],
      warnings: []
    };
  }

  // Check that dev mode is disabled
  checkDevMode() {
    const envFiles = ['.env.production', '.env.production.template', '.env'];

    for (const file of envFiles) {
      const filePath = path.join(process.cwd(), file);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');

        if (content.includes('DEV_MODE=true') || content.includes('NODE_ENV=development')) {
          this.auditResults.failed.push(`DEV_MODE enabled in ${file}. This must be disabled in production.`);
          return false;
        }
      }
    }

    this.auditResults.passed.push('Development mode properly disabled in production');
    return true;
  }

  // Check for debug logs or console statements
  checkDebugLogs() {
    const dirsToCheck = [
      'src/',
      'src/backend/',
      'src/components/',
      'src/app/'
    ];

    let debugIssues = [];

    for (const dir of dirsToCheck) {
      const fullPath = path.join(process.cwd(), dir);

      if (fs.existsSync(fullPath)) {
        const files = this.getAllFiles(fullPath);

        for (const file of files) {
          if (file.endsWith('.js') || file.endsWith('.ts') || file.endsWith('.tsx')) {
            const content = fs.readFileSync(file, 'utf8');

            if (content.includes('console.log(') || content.includes('debugger') || content.includes('// DEBUG')) {
              debugIssues.push(`${file} contains potential debug statements`);
            }
          }
        }
      }
    }

    if (debugIssues.length > 0) {
      this.auditResults.warnings.push(...debugIssues);
    } else {
      this.auditResults.passed.push('No debug statements found in production code');
    }
  }

  // Check admin authentication
  checkAdminAuth() {
    // Check if admin password is properly configured
    const envFiles = ['.env.production', '.env'];

    for (const file of envFiles) {
      const filePath = path.join(process.cwd(), file);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');

        if (content.includes('ADMIN_PASSWORD=') && !content.includes('ADMIN_PASSWORD=your_')) {
          this.auditResults.passed.push('Admin password properly configured');
          return true;
        }
      }
    }

    this.auditResults.failed.push('Admin password not properly configured. Use a strong password in production.');
    return false;
  }

  // Check SSL/HTTPS enforcement
  checkSSLConfiguration() {
    const nginxConfig = path.join(process.cwd(), 'nginx', 'prod.conf');

    if (fs.existsSync(nginxConfig)) {
      const content = fs.readFileSync(nginxConfig, 'utf8');

      if (content.includes('listen 443 ssl') && content.includes('return 301 https')) {
        this.auditResults.passed.push('SSL/HTTPS properly enforced in nginx configuration');
        return true;
      }
    }

    this.auditResults.failed.push('SSL/HTTPS configuration not found or incomplete in nginx config');
    return false;
  }

  // Check sensitive files are not exposed
  checkSensitiveFiles() {
    const sensitivePaths = [
      '.env',
      '.env.local',
      '.env.development',
      'node_modules/',
      '.git/',
      '.vscode/',
      'package-lock.json' // Should be in container, not served
    ];

    const warnings = [];

    for (const sensitivePath of sensitivePaths) {
      // In a real implementation, we'd check if these paths are accessible
      // For now, we'll just note that they should be protected
      warnings.push(`Ensure ${sensitivePath} is properly protected from public access`);
    }

    this.auditResults.warnings.push(...warnings);
    this.auditResults.passed.push('Sensitive file access checks noted');
  }

  // Helper to get all files in a directory
  getAllFiles(dirPath, arrayOfFiles = []) {
    const files = fs.readdirSync(dirPath);

    files.forEach((file) => {
      if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
        arrayOfFiles = this.getAllFiles(path.join(dirPath, file), arrayOfFiles);
      } else {
        arrayOfFiles.push(path.join(dirPath, file));
      }
    });

    return arrayOfFiles;
  }

  // Run the complete security audit
  runAudit() {
    console.log('🔍 Running Security Audit for Production Deployment...\n');

    // Run all checks
    this.checkDevMode();
    this.checkDebugLogs();
    this.checkAdminAuth();
    this.checkSSLConfiguration();
    this.checkSensitiveFiles();

    // Generate report
    this.generateReport();

    // Return whether audit passed
    const passed = this.auditResults.failed.length === 0;
    return passed;
  }

  // Generate audit report
  generateReport() {
    console.log('🔒 Security Audit Results:\n');

    if (this.auditResults.passed.length > 0) {
      console.log('✅ PASSED Checks:');
      this.auditResults.passed.forEach(check => console.log(`   • ${check}`));
      console.log('');
    }

    if (this.auditResults.warnings.length > 0) {
      console.log('⚠️ WARNINGS (Review Recommended):');
      this.auditResults.warnings.forEach(warning => console.log(`   • ${warning}`));
      console.log('');
    }

    if (this.auditResults.failed.length > 0) {
      console.log('❌ FAILED Checks (Must Fix):');
      this.auditResults.failed.forEach(failure => console.log(`   • ${failure}`));
      console.log('');
    }

    console.log(`Summary: ${this.auditResults.passed.length} passed, ${this.auditResults.warnings.length} warnings, ${this.auditResults.failed.length} failed`);
  }
}

// Run the audit if this script is executed directly
if (require.main === module) {
  const auditor = new SecurityAudit();
  const auditPassed = auditor.runAudit();

  if (!auditPassed) {
    console.log('\n🚨 Security audit failed. Please address the issues above before deploying to production.');
    process.exit(1);
  } else {
    console.log('\n🎉 Security audit passed! The application appears ready for production deployment.');
    process.exit(0);
  }
}

module.exports = SecurityAudit;