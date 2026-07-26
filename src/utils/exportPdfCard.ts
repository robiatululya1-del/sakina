import { JournalEntry } from '../types';
import { MOOD_OPTIONS } from '../data/islamicQuotes';

/**
 * Generates an aesthetic, printable HTML document for a single journal entry
 * and triggers window.print() (which allows saving as PDF or printing directly).
 */
export function exportSingleEntryToPDF(entry: JournalEntry) {
  const moodObj = MOOD_OPTIONS.find((m) => m.id === entry.mood);
  const moodText = moodObj ? `${moodObj.emoji} ${moodObj.label}` : '🌸 Netral';

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>${entry.title || 'Jurnal Reframing Sakinaa Space'}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap');
        
        @page {
          size: A4;
          margin: 15mm;
        }

        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #FAF6F0;
          color: #4B3621;
          margin: 0;
          padding: 20px;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .card-container {
          max-width: 680px;
          margin: 0 auto;
          background-color: #FDF6E3;
          border: 2px solid #D4A373;
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 10px 25px rgba(75, 54, 33, 0.08);
          position: relative;
        }

        .header-logo {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px dashed #E6D5B8;
          padding-bottom: 16px;
          margin-bottom: 24px;
        }

        .brand-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          color: #4B3621;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .brand-subtitle {
          font-size: 11px;
          color: #7D5A50;
          margin-top: 2px;
        }

        .date-badge {
          background-color: #F4EDE4;
          border: 1px solid #D4A373;
          color: #4B3621;
          font-size: 11px;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 20px;
        }

        .entry-title {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          color: #4B3621;
          margin-bottom: 12px;
          line-height: 1.3;
        }

        .meta-tags {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .tag {
          background-color: #4B3621;
          color: #FDF6E3;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 12px;
        }

        .level-badge {
          background-color: #D4A373;
          color: #4B3621;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 12px;
        }

        .reframing-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
          margin-bottom: 20px;
        }

        .box-uncontrollable {
          background-color: #4B3621;
          color: #FDF6E3;
          padding: 16px;
          border-radius: 16px;
          border: 1px solid #D4A373;
        }

        .box-uncontrollable h4 {
          margin: 0 0 6px 0;
          font-size: 12px;
          color: #D4A373;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .box-controllable {
          background-color: #F4EDE4;
          color: #4B3621;
          padding: 16px;
          border-radius: 16px;
          border: 1px solid #E6D5B8;
        }

        .box-controllable h4 {
          margin: 0 0 6px 0;
          font-size: 12px;
          color: #4B3621;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .text-content {
          white-space: pre-line;
          font-size: 13px;
          line-height: 1.6;
        }

        .main-notes {
          background-color: #FFFFFF;
          border: 1px solid #E6D5B8;
          border-radius: 16px;
          padding: 18px;
          font-size: 13px;
          line-height: 1.6;
          color: #4B3621;
          margin-bottom: 24px;
        }

        .quote-footer {
          border-top: 1px solid #E6D5B8;
          padding-top: 16px;
          text-align: center;
          font-size: 11px;
          color: #7D5A50;
          font-style: italic;
        }

        .watermark {
          position: absolute;
          bottom: 12px;
          right: 20px;
          font-size: 28px;
          opacity: 0.8;
        }

        @media print {
          body {
            background-color: #FFFFFF;
            padding: 0;
          }
          .card-container {
            border: 1.5px solid #D4A373;
            box-shadow: none;
          }
        }
      </style>
    </head>
    <body>
      <div class="card-container">
        
        <div class="header-logo">
          <div>
            <div class="brand-title">
              <span>🌸</span> Sakinaa Space
            </div>
            <div class="brand-subtitle">Kartu Reframing Jurnal Overthinking & Tawakkal</div>
          </div>
          <div class="date-badge">
            📅 ${entry.dateDisplay || new Date().toLocaleDateString('id-ID')}
          </div>
        </div>

        <div class="entry-title">${entry.title}</div>

        <div class="meta-tags">
          <span class="tag">Mood: ${moodText}</span>
          ${
            entry.overthinkingLevel
              ? `<span class="level-badge">Level Overthinking: ${entry.overthinkingLevel}/5</span>`
              : ''
          }
        </div>

        ${
          entry.uncontrollableThoughts || entry.controllableActions
            ? `
          <div class="reframing-grid">
            ${
              entry.uncontrollableThoughts
                ? `
              <div class="box-uncontrollable">
                <h4>☁️ Di Luar Kendaliku (Pasrahkan / Tawakkal)</h4>
                <div class="text-content">${entry.uncontrollableThoughts}</div>
              </div>
            `
                : ''
            }

            ${
              entry.controllableActions
                ? `
              <div class="box-controllable">
                <h4>🌱 Dalam Kendaliku (Fokus Usaha & Doa)</h4>
                <div class="text-content">${entry.controllableActions}</div>
              </div>
            `
                : ''
            }
          </div>
        `
            : ''
        }

        ${
          entry.content
            ? `
          <div class="main-notes">
            <strong>Catatan Refleksi:</strong>
            <div style="margin-top: 8px;">${entry.content}</div>
          </div>
        `
            : ''
        }

        <div class="quote-footer">
          "Barangsiapa bertawakal kepada Allah, niscaya Allah akan mencukupkan (keperluan)nya." (QS. At-Talaq: 3)<br/>
          <strong>Sakinaa Space 🌿 — Ruang Penenang Overthinking & Anxiety</strong>
        </div>

        <div class="watermark">${entry.cuteSticker || '🕌🤍'}</div>

      </div>

      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
          }, 300);
        };
      </script>
    </body>
    </html>
  `;

  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  } else {
    alert('Browser memblokir popup print. Silakan izinkan popup untuk mengunduh PDF.');
  }
}

/**
 * Export all entries into a beautiful printable archive document
 */
export function exportAllEntriesToPDF(entries: JournalEntry[]) {
  if (!entries || entries.length === 0) {
    alert('Belum ada jurnal yang tersimpan untuk diekspor.');
    return;
  }

  const entriesHtml = entries
    .map((e, index) => {
      const moodObj = MOOD_OPTIONS.find((m) => m.id === e.mood);
      const moodText = moodObj ? `${moodObj.emoji} ${moodObj.label}` : '🌸 Netral';

      return `
      <div class="entry-card">
        <div class="entry-header">
          <span class="entry-index">#${index + 1}</span>
          <span class="entry-date">📅 ${e.dateDisplay}</span>
          <span class="entry-mood">${moodText}</span>
        </div>
        <h3 class="entry-title">${e.title}</h3>
        
        ${
          e.uncontrollableThoughts
            ? `<div class="box uncontrollable"><strong>☁️ Di Luar Kendali:</strong> ${e.uncontrollableThoughts}</div>`
            : ''
        }
        ${
          e.controllableActions
            ? `<div class="box controllable"><strong>🌱 Dalam Kendali:</strong> ${e.controllableActions}</div>`
            : ''
        }
        ${e.content ? `<div class="content-box">${e.content}</div>` : ''}
      </div>
    `;
    })
    .join('');

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Buku Jurnal Refleksi - Sakinaa Space</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Playfair+Display:wght@700&display=swap');
        
        @page { size: A4; margin: 15mm; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; background: #FAF6F0; color: #4B3621; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #D4A373; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { font-family: 'Playfair Display', serif; color: #4B3621; margin: 0; font-size: 28px; }
        .header p { color: #7D5A50; font-size: 12px; margin-top: 4px; }
        .entry-card { background: #FDF6E3; border: 1px solid #E6D5B8; border-radius: 16px; padding: 20px; margin-bottom: 20px; page-break-inside: avoid; }
        .entry-header { display: flex; gap: 12px; font-size: 11px; color: #7D5A50; margin-bottom: 8px; font-weight: 600; }
        .entry-index { background: #4B3621; color: #FDF6E3; padding: 2px 8px; border-radius: 8px; }
        .entry-title { font-family: 'Playfair Display', serif; font-size: 18px; color: #4B3621; margin: 0 0 10px 0; }
        .box { font-size: 12px; padding: 10px 14px; border-radius: 10px; margin-bottom: 8px; }
        .uncontrollable { background: #4B3621; color: #FDF6E3; }
        .uncontrollable strong { color: #D4A373; }
        .controllable { background: #F4EDE4; color: #4B3621; border: 1px solid #E6D5B8; }
        .content-box { background: #FFF; border: 1px solid #E6D5B8; padding: 12px; border-radius: 10px; font-size: 12px; line-height: 1.5; }
        .footer { text-align: center; font-size: 11px; color: #7D5A50; margin-top: 30px; border-top: 1px solid #E6D5B8; padding-top: 15px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🌸 Sakinaa Space - Arsip Jurnal Refleksi</h1>
        <p>Kumpulan Catatan Reframing, Overthinking, & Doa Tawakkal (${entries.length} Catatan)</p>
      </div>
      <div>
        ${entriesHtml}
      </div>
      <div class="footer">
        Dicetak dari Sakinaa Space 🌿 • ${new Date().toLocaleDateString('id-ID')}
      </div>
      <script>
        window.onload = function() {
          setTimeout(function() { window.print(); }, 300);
        };
      </script>
    </body>
    </html>
  `;

  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  }
}
