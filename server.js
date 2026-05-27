const express = require('express');
const multer = require('multer');
const path = require('path');
const os = require('os');
const fs = require('fs');

const app = express();
const PORT = 3000;

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});
const upload = multer({ storage: storage });

app.use(express.static(path.join(__dirname, 'public')));

// Rota de Upload API
app.post('/upload', upload.single('arquivo'), (req, res) => {
    if (!req.file) return res.status(400).send('Nenhum arquivo enviado.');
    res.status(200).send('Arquivo recebido com sucesso.');
});

// NOVA ROTA: Lista todos os arquivos disponíveis para download
app.get('/arquivos', (req, res) => {
    fs.readdir(uploadDir, (err, files) => {
        if (err) return res.status(500).send('Erro ao ler arquivos.');
        // Retorna a lista de nomes de arquivos
        res.json(files);
    });
});

// NOVA ROTA: Faz o download de um arquivo específico
app.get('/download/:nome', (req, res) => {
    const fileName = req.params.nome;
    const filePath = path.join(uploadDir, fileName);
    
    if (fs.existsSync(filePath)) {
        res.download(filePath);
    } else {
        res.status(404).send('Arquivo não encontrado.');
    }
});

function getLocalIp() {
    const interfaces = os.networkInterfaces();
    for (let name of Object.keys(interfaces)) {
        for (let iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

const LOCAL_IP = getLocalIp();

app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 Drop-Fi rodando com sucesso!`);
    console.log(`💻 No seu PC, acesse: http://localhost:${PORT}`);
    console.log(`📱 No Celular (na mesma rede), acesse: http://${LOCAL_IP}:${PORT}\n`);
});