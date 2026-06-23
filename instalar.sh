#!/bin/bash

# ==========================================
# DEPLOY PONTO DIGITAL - SERVIDOR LINUX
# Otimizado para i3 3ª Geração / HDD
# ==========================================

echo "🚀 Iniciando o deploy do site Ponto Digital..."

# 1. Atualiza os pacotes e instala o Nginx (Servidor Web super leve, perfeito para HDD/i3)
echo "📦 Instalando o servidor Nginx..."
sudo apt update
sudo apt install nginx -y

# 2. Limpa a pasta padrão do Nginx
echo "🧹 Limpando o servidor antigo..."
sudo rm -rf /var/www/html/*

# 3. Copia os arquivos do site para a pasta pública
echo "📂 Copiando os novos arquivos..."
sudo cp index.html servicos.html sobre.html style.css script.js alexander.jpg /var/www/html/

# 4. Ajusta as permissões para segurança
echo "🔒 Ajustando permissões de leitura..."
sudo chown -R www-data:www-data /var/www/html
sudo chmod -R 755 /var/www/html

# 5. Reinicia o servidor
echo "⚡ Reiniciando o servidor..."
sudo systemctl restart nginx
sudo systemctl enable nginx

echo ""
echo "✅ DEPLOY CONCLUÍDO COM SUCESSO!"
echo "O site Ponto Digital já está rodando. Acesse o IP do servidor no seu navegador."
