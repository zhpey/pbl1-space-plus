const configuredUrl = process.env.SITE_URL || 'https://zhpey.github.io/pbl1-space-plus/';
const parsedUrl = new URL(configuredUrl);
if (!['https:', 'http:'].includes(parsedUrl.protocol) || parsedUrl.search || parsedUrl.hash) {
  throw new Error('SITE_URL must be an absolute HTTP(S) URL without a query or fragment.');
}
if (!parsedUrl.pathname.endsWith('/')) parsedUrl.pathname += '/';
module.exports = { siteUrl: parsedUrl.toString() };
