# Poesia sem frescura — EP. 01

Requisitos: Node.js 18+ e npm.

    npm install        # só necessário para renderizar (baixa o Puppeteer)
    npm start          # abre o player em http://localhost:3000 (sem dependências)
    npm run render     # gera frames/frame0000.png ... frame1349.png (1080x1920)
    npm run mp4        # igual ao anterior e monta o MP4 (precisa do ffmpeg no PATH)

O player fica em public/index.html; toda a animação é função do tempo em renderAt(t).
