const fs = require('fs');
const path = require('path');

const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';

if (!isProduction) {
  process.exit(0);
}

const siteConfigPath = path.join(__dirname, '../src/constants/site.ts');
const siteConfigContent = fs.readFileSync(siteConfigPath, 'utf8');

const warnings = [];

// Check for placeholder patterns in regNo only
if (siteConfigContent.includes('[REG_NO]')) {
  warnings.push('registration number missing');
}

// Check for empty regNo values
const emptyRegMatch = siteConfigContent.match(/regNo:\s*""/);
if (emptyRegMatch) {
  warnings.push('registration number missing');
}

if (warnings.length > 0) {
  console.warn('⚠️  Warning: ' + warnings.join(', '));
  console.warn('Add registration numbers to DOCTOR_CREDENTIALS in src/constants/site.ts when available');
}

console.log('✅ Build check complete');
process.exit(0);
