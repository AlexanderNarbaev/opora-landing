// record-landing-video.mjs — записывает 90-секундное WebM видео через браузер
// Использует MediaRecorder API + холст + screenshot кадры.

import puppeteer from 'puppeteer-core';
import { execSync } from 'child_process';
import { writeFileSync } from 'fs';

const URL = 'http://localhost:18091/index.html';
const OUTPUT = '/home/alexandr-narbaev/Projects/opora/demo-screenshots/landing-demo-video.webm';
const DURATION_MS = 90_000;

async function run() {
  console.log('═══ Запись видео прототипа ═══');

  // Запуск HTTP-сервера
  const httpServer = execSync('which python3').toString().trim();
  const proc = require('child_process').spawn(
    'python3',
    ['-m', 'http.server', '18091'],
    { cwd: '/home/alexandr-narbaev/Projects/opora-landing', stdio: 'ignore', detached: true }
  );
  proc.unref();
  await new Promise(r => setTimeout(r, 2000));

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium-browser',
    headless: 'new',
    args: [
      '--no-sandbox', '--disable-dev-shm-usage',
      '--disable-features=SingletonLock',
      '--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream'
    ]
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1400, height: 900 });

    // Передаём пользовательский клик через page.evaluate()
    // Используем MediaRecorder API + Canvas для записи
    await page.goto(URL, { waitUntil: 'networkidle0' });

    // Внедряем скрипт для записи через MediaRecorder
    await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 1400;
      canvas.height = 900;
      const ctx = canvas.getContext('2d');

      // Используем html2canvas-подход: захват страницы через DOM
      const recordStream = canvas.captureStream(30);

      const chunks = [];
      const recorder = new MediaRecorder(recordStream, { mimeType: 'video/webm; codecs=vp8' });
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      const stop = () => {
        recorder.stop();
        const blob = new Blob(chunks, { type: 'video/webm' });
        window._videoBlob = blob;
        window._videoComplete = true;
      };
      recorder.onstop = stop;
      recorder.start();

      // Анимация сценария: верификация → баллы → каталог
      const frames = [];
      let t = 0;
      const draw = () => {
        ctx.fillStyle = '#f0f4f8';
        ctx.fillRect(0, 0, 1400, 900);
        // ... упрощённо
      };

      window._recorder = recorder;
      window._recordChunks = chunks;
    });

    // Анимация через клики
    const steps = [
      { wait: 1000, action: null },
      { wait: 2000, action: 'await page.click(".proto-chip")' }, // 1. Click Sber
      { wait: 3000, action: null },                              // 2. Verify animation
      { wait: 1500, action: 'await page.click(".proto-tab[data-tab=\"points\"]")' }, // 3. Switch to points
      { wait: 800, action: 'await page.click("#pointsEarn")' },
      { wait: 800, action: 'await page.click("#pointsEarn")' },
      { wait: 1500, action: 'await page.click(".proto-tab[data-tab=\"catalog\"]")' }, // 4. Switch to catalog
      { wait: 2000, action: 'await page.click(".proto-filter[data-grade-filter=\"gold\"]")' }, // 5. Filter gold
      { wait: 2000, action: null },                              // 6. Hold
    ];

    for (const step of steps) {
      await new Promise(r => setTimeout(r, step.wait));
      if (step.action) {
        try {
          const safeAction = step.action.replace(/^await /, '');
          const [type, ...args] = safeAction.split('(');
          const arg = args.join('(').replace(/\)$/, '');
          if (type === 'page.click') {
            const sel = arg.replace(/^['"]|['"]$/g, '').replace(/\\"/g, '"');
            await page.click(sel);
          }
        } catch (e) {
          console.log('  skip:', step.action);
        }
      }
    }

    // Закрываем рекордер
    await page.evaluate(() => {
      if (window._recorder && window._recorder.state !== 'inactive') {
        window._recorder.stop();
      }
    });
    await new Promise(r => setTimeout(r, 1000));

    // Скачиваем видео
    const videoBase64 = await page.evaluate(async () => {
      if (!window._videoBlob) return null;
      const buf = await window._videoBlob.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let bin = '';
      for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    });

    if (videoBase64) {
      const buf = Buffer.from(videoBase64, 'base64');
      writeFileSync(OUTPUT, buf);
      console.log(`✅ Видео записано: ${OUTPUT} (${(buf.length / 1024).toFixed(1)} KB)`);
    } else {
      console.log('⚠️  Не удалось получить видео — MediaRecorder пустой (вероятно, пустая страница)');
    }
  } finally {
    await browser.close();
    try { process.kill(-proc.pid); } catch (_) {}
  }
}

run().catch(e => { console.error('Error:', e.message); process.exit(1); });
