const fs = require('fs');
const path = require('path');

const dir = 'd:/Bus-Track/Frontend/bus-track/src';

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Remove Staff Login links
  content = content.replace(/<Link[^>]*to="\/staff-login"[^>]*>Staff Login<\/Link>/g, '');
  // Remove Staff Registration links
  content = content.replace(/<Link[^>]*to="\/staff-registration"[^>]*>Staff Registration<\/Link>/g, '');

  if (filePath.endsWith('App.jsx')) {
    content = content.replace(/import StaffLogin from "\.\/pages\/StaffLogin";\r?\n/, '');
    content = content.replace(/<Route path="\/staff-login" element={<StaffLogin \/>} \/>\s*\r?\n/, '');
  }

  if (filePath.endsWith('AdminLogin.jsx')) {
    content = content.replace(/<Link to="\/staff-login" className="role-link inactive-role">\s*Staff\s*<\/Link>/g, '');
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated', filePath);
  }
}

function walkDir(currentDir) {
  const files = fs.readdirSync(currentDir);
  for (const file of files) {
    const fullPath = path.join(currentDir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      processFile(fullPath);
    }
  }
}

walkDir(dir);
