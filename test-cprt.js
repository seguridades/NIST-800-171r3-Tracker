const https = require('https');
https.get('https://csrc.nist.gov/extensions/cprt/api/v1/frameworks/SP_800_171A_3_0_0', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(data.slice(0, 500)));
});
