/**
 * Generate PRINTABLE QR Codes for Quiz Buzzer System
 * Creates individual full-page QR codes for each contestant
 * Run: node generate-qr.js
 */

const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Get local IP
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

const IP = getLocalIP();
const PORT = 3000;
const BASE_URL = `http://${IP}:${PORT}`;

// Create qr-codes directory
const qrDir = path.join(__dirname, 'qr-codes');
if (!fs.existsSync(qrDir)) {
    fs.mkdirSync(qrDir);
}

// Contestant colors
const colors = {
    1: { bg: '#ff4757', name: 'Red' },
    2: { bg: '#3742fa', name: 'Blue' },
    3: { bg: '#2ed573', name: 'Green' },
    4: { bg: '#ffa502', name: 'Orange' },
    5: { bg: '#a55eea', name: 'Purple' },
    6: { bg: '#1e90ff', name: 'DodgerBlue' },
    7: { bg: '#ff1493', name: 'DeepPink' },
    8: { bg: '#00ced1', name: 'DarkTurquoise' },
    9: { bg: '#ff8c00', name: 'DarkOrange' },
    10: { bg: '#8a2be2', name: 'BlueViolet' }
};

const pages = [
    { name: 'display', url: `${BASE_URL}/display`, label: 'Host Display', color: '#667eea' },
    { name: 'buzzer-1', url: `${BASE_URL}/buzzer/1`, label: 'Contestant 1', id: 1 },
    { name: 'buzzer-2', url: `${BASE_URL}/buzzer/2`, label: 'Contestant 2', id: 2 },
    { name: 'buzzer-3', url: `${BASE_URL}/buzzer/3`, label: 'Contestant 3', id: 3 },
    { name: 'buzzer-4', url: `${BASE_URL}/buzzer/4`, label: 'Contestant 4', id: 4 },
    { name: 'buzzer-5', url: `${BASE_URL}/buzzer/5`, label: 'Contestant 5', id: 5 },
    { name: 'buzzer-6', url: `${BASE_URL}/buzzer/6`, label: 'Contestant 6', id: 6 },
    { name: 'buzzer-7', url: `${BASE_URL}/buzzer/7`, label: 'Contestant 7', id: 7 },
    { name: 'buzzer-8', url: `${BASE_URL}/buzzer/8`, label: 'Contestant 8', id: 8 },
    { name: 'buzzer-9', url: `${BASE_URL}/buzzer/9`, label: 'Contestant 9', id: 9 },
    { name: 'buzzer-10', url: `${BASE_URL}/buzzer/10`, label: 'Contestant 10', id: 10 },
];

console.log('\n========================================');
console.log('   📱 GENERATING PRINTABLE QR CODES');
console.log('========================================\n');
console.log(`Server Address: ${BASE_URL}\n`);

async function generateAll() {
    for (const page of pages) {
        const filePath = path.join(qrDir, `${page.name}.png`);
        await QRCode.toFile(filePath, page.url, {
            width: 600,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        });
        console.log(`✅ ${page.label}: ${filePath}`);

        // Generate individual printable HTML page
        const bgColor = page.id ? colors[page.id].bg : page.color;
        const printHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>QR Code - ${page.label}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        @page {
            size: A4;
            margin: 0;
        }
        
        body {
            font-family: 'Inter', Arial, sans-serif;
            width: 210mm;
            height: 297mm;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: linear-gradient(180deg, ${bgColor} 0%, ${bgColor}dd 100%);
            color: white;
            text-align: center;
            padding: 20mm;
        }
        
        .header {
            margin-bottom: 15mm;
        }
        
        .title {
            font-size: 48pt;
            font-weight: 900;
            margin-bottom: 5mm;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .subtitle {
            font-size: 18pt;
            opacity: 0.9;
        }
        
        .qr-container {
            background: white;
            padding: 10mm;
            border-radius: 15mm;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            margin-bottom: 15mm;
        }
        
        .qr-code {
            width: 100mm;
            height: 100mm;
        }
        
        .url {
            font-size: 14pt;
            background: rgba(255,255,255,0.2);
            padding: 5mm 10mm;
            border-radius: 5mm;
            margin-bottom: 10mm;
            word-break: break-all;
        }
        
        .instructions {
            font-size: 16pt;
            opacity: 0.9;
            line-height: 1.6;
        }
        
        .number {
            font-size: 120pt;
            font-weight: 900;
            position: absolute;
            bottom: 30mm;
            right: 30mm;
            opacity: 0.15;
        }
        
        @media print {
            body {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="title">🎯 ${page.label}</div>
        <div class="subtitle">Quiz Buzzer System</div>
    </div>
    
    <div class="qr-container">
        <img src="${page.name}.png" class="qr-code" alt="QR Code">
    </div>
    
    <div class="url">${page.url}</div>
    
    <div class="instructions">
        📱 Scan this QR code with your phone camera<br>
        ✍️ Enter your name<br>
        🔔 Press BUZZ when you know the answer!
    </div>
    
    ${page.id ? `<div class="number">${page.id}</div>` : ''}
</body>
</html>
        `;

        fs.writeFileSync(path.join(qrDir, `print-${page.name}.html`), printHtml);
    }

    // Generate overview page with all QR codes
    const overviewHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>Quiz Buzzer - All QR Codes</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            background: #1a1a2e;
            color: white;
            padding: 2rem;
        }
        
        h1 {
            text-align: center;
            font-size: 2rem;
            color: #667eea;
            margin-bottom: 0.5rem;
        }
        
        .subtitle {
            text-align: center;
            color: #888;
            margin-bottom: 2rem;
        }
        
        .server-info {
            text-align: center;
            background: rgba(255,255,255,0.1);
            padding: 1rem 2rem;
            border-radius: 10px;
            display: inline-block;
            margin: 0 auto 2rem;
            width: 100%;
            max-width: 400px;
        }
        
        .server-info span {
            color: #667eea;
            font-weight: 700;
            font-size: 1.2rem;
        }
        
        .print-links {
            text-align: center;
            margin-bottom: 2rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.5rem;
        }
        
        .print-links a {
            display: inline-block;
            padding: 0.75rem 1.5rem;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: all 0.2s;
        }
        
        .print-links a:hover {
            transform: translateY(-2px);
            filter: brightness(1.1);
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .qr-card {
            background: rgba(255,255,255,0.05);
            border-radius: 16px;
            padding: 1.5rem;
            text-align: center;
            border: 2px solid rgba(255,255,255,0.1);
            transition: all 0.3s;
        }
        
        .qr-card:hover {
            border-color: rgba(255,255,255,0.3);
            transform: translateY(-5px);
        }
        
        .qr-card.contestant-1 { border-color: rgba(255,71,87,0.5); }
        .qr-card.contestant-2 { border-color: rgba(55,66,250,0.5); }
        .qr-card.contestant-3 { border-color: rgba(46,213,115,0.5); }
        .qr-card.contestant-4 { border-color: rgba(255,165,2,0.5); }
        .qr-card.contestant-5 { border-color: rgba(165,94,234,0.5); }
        .qr-card.contestant-6 { border-color: rgba(30,144,255,0.5); }
        .qr-card.contestant-7 { border-color: rgba(255,20,147,0.5); }
        .qr-card.contestant-8 { border-color: rgba(0,206,209,0.5); }
        .qr-card.contestant-9 { border-color: rgba(255,140,0,0.5); }
        .qr-card.contestant-10 { border-color: rgba(138,43,226,0.5); }
        .qr-card.display { border-color: rgba(102,126,234,0.5); }
        
        .qr-card img {
            width: 200px;
            height: 200px;
            border-radius: 8px;
            margin-bottom: 1rem;
        }
        
        .qr-card h3 {
            font-size: 1.3rem;
            margin-bottom: 0.5rem;
        }
        
        .qr-card p {
            color: #888;
            font-size: 0.9rem;
            word-break: break-all;
            margin-bottom: 1rem;
        }
        
        .qr-card .print-btn {
            display: inline-block;
            padding: 0.5rem 1rem;
            background: rgba(255,255,255,0.1);
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-size: 0.85rem;
            transition: all 0.2s;
        }
        
        .qr-card .print-btn:hover {
            background: rgba(255,255,255,0.2);
        }
        
        @media print {
            body { background: white; color: black; }
            .qr-card { border: 2px solid #333; page-break-inside: avoid; }
            .qr-card p { color: #333; }
            .print-links { display: none; }
        }
    </style>
</head>
<body>
    <h1>🎯 Quiz Buzzer System</h1>
    <p class="subtitle">Scan QR codes to join</p>
    
    <div style="text-align: center;">
        <div class="server-info">
            Server: <span>${BASE_URL}</span>
        </div>
    </div>
    
    <div class="print-links">
        <a href="print-display.html" target="_blank">🖨️ Print Host Display QR</a>
        <a href="print-buzzer-1.html" target="_blank">🖨️ Print Contestant 1</a>
        <a href="print-buzzer-2.html" target="_blank">🖨️ Print Contestant 2</a>
        <a href="print-buzzer-3.html" target="_blank">🖨️ Print Contestant 3</a>
        <a href="print-buzzer-4.html" target="_blank">🖨️ Print Contestant 4</a>
        <a href="print-buzzer-5.html" target="_blank">🖨️ Print Contestant 5</a>
        <a href="print-buzzer-6.html" target="_blank">🖨️ Print Contestant 6</a>
        <a href="print-buzzer-7.html" target="_blank">🖨️ Print Contestant 7</a>
        <a href="print-buzzer-8.html" target="_blank">🖨️ Print Contestant 8</a>
        <a href="print-buzzer-9.html" target="_blank">🖨️ Print Contestant 9</a>
        <a href="print-buzzer-10.html" target="_blank">🖨️ Print Contestant 10</a>
    </div>
    
    <div class="grid">
        ${pages.map(p => `
        <div class="qr-card ${p.id ? `contestant-${p.id}` : 'display'}">
            <img src="${p.name}.png" alt="${p.label}">
            <h3>${p.label}</h3>
            <p>${p.url}</p>
            <a href="print-${p.name}.html" target="_blank" class="print-btn">🖨️ Print Full Page</a>
        </div>
        `).join('')}
    </div>
</body>
</html>
    `;

    fs.writeFileSync(path.join(qrDir, 'index.html'), overviewHtml);
    console.log(`\n✅ Overview page: ${path.join(qrDir, 'index.html')}`);

    console.log('\n========================================');
    console.log('   📋 PRINTABLE QR CODE PAGES CREATED');
    console.log('========================================');
    console.log('\nIndividual printable pages:');
    console.log(`  - print-display.html     (Host Display)`);
    console.log(`  - print-buzzer-1.html    (Contestant 1 - Red)`);
    console.log(`  - print-buzzer-2.html    (Contestant 2 - Blue)`);
    console.log(`  - print-buzzer-3.html    (Contestant 3 - Green)`);
    console.log(`  - print-buzzer-4.html    (Contestant 4 - Orange)`);
    console.log(`  - print-buzzer-5.html    (Contestant 5 - Purple)`);
    console.log(`  - print-buzzer-6.html    (Contestant 6 - DodgerBlue)`);
    console.log(`  - print-buzzer-7.html    (Contestant 7 - DeepPink)`);
    console.log(`  - print-buzzer-8.html    (Contestant 8 - DarkTurquoise)`);
    console.log(`  - print-buzzer-9.html    (Contestant 9 - DarkOrange)`);
    console.log(`  - print-buzzer-10.html   (Contestant 10 - BlueViolet)`);
    console.log('\nTo print:');
    console.log('  1. Open qr-codes/index.html in browser');
    console.log('  2. Click "Print Full Page" on any QR code');
    console.log('  3. Press Ctrl+P to print');
    console.log('\n========================================\n');
}

generateAll().catch(console.error);
