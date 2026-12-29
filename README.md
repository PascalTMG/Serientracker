# Film- und Serien-Tracker

Mehrteilige Web-App für Vercel mit Node.js-API, Profilen, Filtern, Zeitstrahl und IMDb-Suche.

## Lokal starten
Voraussetzungen: Node.js 20 oder neuer und eine Neon-PostgreSQL-Datenbank.

```bash
npm install
npx vercel dev
```

## Auf Vercel bereitstellen
1. Repository in Vercel importieren (Framework: **Other**, Root Directory: Repository-Verzeichnis).
2. Über den Vercel Marketplace eine Neon-PostgreSQL-Datenbank anbinden.
3. Prüfen, dass `DATABASE_URL` für Production und Preview gesetzt ist.
4. Deployen. Die Tabelle `tracker_state` wird beim ersten API-Aufruf automatisch angelegt.

Die Daten werden pro Browser-Gerät über eine zufällige Geräte-ID gespeichert; zusätzlich gibt es eine lokale Sicherung. Ohne Datenbank läuft die Oberfläche im lokalen Modus. Für Synchronisierung zwischen Geräten und geschützte persönliche Konten ist als nächster Schritt Authentifizierung nötig.

## Struktur
- `public/index.html` – Einstiegspunkt
- `public/styles.css` – Gestaltung
- `public/js/data.js` – Katalogdaten
- `public/js/app.js` – Oberfläche und Interaktionen
- `api/state.js` – Node.js-API und Datenbankspeicherung
- `package.json` / `vercel.json` – Konfiguration
