# Drop-Fi (Wi-Fi Local File Uploader)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

Uma ferramenta leve, veloz e minimalista desenvolvida em JavaScript para substituir o pareamento lento do Bluetooth na hora de transferir arquivos entre dispositivos. Se os aparelhos estão conectados na mesma rede Wi-Fi, você consegue enviar fotos, vídeos e documentos do celular para o PC (ou vice-versa) instantaneamente através do navegador.

---

## ⚡ Por que usar?

* **Velocidade de Rede Local:** Transferências limitadas apenas pela velocidade do seu roteador (muito mais rápido que Bluetooth).
* **Sem Instalação no Cliente:** O celular ou o outro computador não precisam de nenhum app, apenas acessar o IP do servidor pelo navegador.
* **Multiplataforma:** Funciona em Android, iOS, Windows, Linux e macOS.
* **Privacidade:** Seus arquivos não passam por nenhum servidor na nuvem. Tudo roda estritamente dentro da sua rede local.

---

## 🛠️ Tecnologias Utilizadas

* **Runtime:** [Node.js](https://nodejs.org/)
* **Framework Web:** [Express](https://expressjs.com/)
* **Multipart Data/Upload:** [Multer](https://github.com/expressjs/multer)

---

## 📦 Como Instalar e Rodar

### Pré-requisitos
Antes de começar, você vai precisar do [Node.js](https://nodejs.org/) instalado na sua máquina.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/IgorAlvesSG/Drop-Fi.git](https://github.com/IgorAlvesSG/Drop-Fi.git)
   cd Drop-Fi