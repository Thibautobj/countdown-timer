// API endpoint Vercel : /api/timer.gif?end=2026-05-15T18:00:00
// Génère un GIF animé de compte à rebours (10 secondes de boucle)

const { createCanvas, registerFont } = require('canvas');
const GIFEncoder = require('gif-encoder-2');

module.exports = async (req, res) => {
  try {
    // Récupération des paramètres
    const {
      end,                    // Date de fin ISO ex: 2026-05-15T18:00:00
      bg = 'ffffff',          // Couleur de fond (hex sans #)
      color = '000000',       // Couleur du texte (hex sans #)
      labelColor = '888888',  // Couleur des labels (hex sans #)
      width = '600',          // Largeur en px
      height = '150',         // Hauteur en px
      font = 'Arial',         // Police
    } = req.query;

    if (!end) {
      res.status(400).send('Parameter "end" is required (ISO date format)');
      return;
    }

    const endDate = new Date(end);
    if (isNaN(endDate.getTime())) {
      res.status(400).send('Invalid date format. Use ISO format: 2026-05-15T18:00:00');
      return;
    }

    const W = parseInt(width);
    const H = parseInt(height);
    const bgColor = '#' + bg;
    const txtColor = '#' + color;
    const lblColor = '#' + labelColor;

    // Configuration du GIF (10 frames d'1 seconde = 10s de boucle)
    const encoder = new GIFEncoder(W, H, 'neuquant', false);
    encoder.setDelay(1000); // 1 seconde par frame
    encoder.setRepeat(0);   // Boucle infinie
    encoder.start();

    const canvas = createCanvas(W, H);
    const ctx = canvas.getContext('2d');

    // Génération de 10 frames (chacune représentant 1 seconde de moins)
    const now = Date.now();
    for (let i = 0; i < 10; i++) {
      const currentTime = now + i * 1000;
      const remaining = Math.max(0, endDate.getTime() - currentTime);

      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      // Fond
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, W, H);

      // Calcul positions : 4 colonnes équidistantes
      const colWidth = W / 4;
      const numberY = H * 0.50;
      const labelY = H * 0.78;

      // Tailles de police adaptatives
      const numberSize = Math.floor(H * 0.42);
      const labelSize = Math.floor(H * 0.13);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const values = [
        { num: String(days).padStart(2, '0'), label: 'JOURS' },
        { num: String(hours).padStart(2, '0'), label: 'HEURES' },
        { num: String(minutes).padStart(2, '0'), label: 'MIN' },
        { num: String(seconds).padStart(2, '0'), label: 'SEC' },
      ];

      values.forEach((v, idx) => {
        const x = colWidth * idx + colWidth / 2;

        // Chiffre
        ctx.fillStyle = txtColor;
        ctx.font = `bold ${numberSize}px ${font}`;
        ctx.fillText(v.num, x, numberY);

        // Label
        ctx.fillStyle = lblColor;
        ctx.font = `${labelSize}px ${font}`;
        ctx.fillText(v.label, x, labelY);
      });

      encoder.addFrame(ctx);
    }

    encoder.finish();
    const buffer = encoder.out.getData();

    // Headers anti-cache (CRUCIAL pour que le timer se mette à jour à chaque ouverture)
    res.setHeader('Content-Type', 'image/gif');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('Content-Length', buffer.length);

    res.status(200).send(buffer);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error generating timer: ' + err.message);
  }
};
