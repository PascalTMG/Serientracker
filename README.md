# Film- und Serien-Tracker

Mehrteilige Web-App für Vercel mit Node.js-API, Profilen, Filtern, Zeitstrahl und IMDb-Suche.

## Lokal starten
Voraussetzungen: Node.js 26 und eine Neon-PostgreSQL-Datenbank.

```bash
npm install
npx vercel dev
```

Für Datenbanksynchronisierung lokal eine Datei `.env.local` mit dem Neon-Connection-String anlegen:

```env
DATABASE_URL=postgresql://...
TMDB_READ_ACCESS_TOKEN=...
```

Ohne `DATABASE_URL` funktioniert die App im lokalen Browser-Speichermodus; Daten werden dann nicht mit der Datenbank synchronisiert. Ohne TMDb-Zugangsdaten bleiben Poster leer.

## Auf Vercel bereitstellen
1. Repository in Vercel importieren (Root Directory: Repository-Verzeichnis). `app.js` ist der Node.js-Entrypoint und liefert die statischen Dateien aus `public/` sowie `/api/state` aus.
2. Über den Vercel Marketplace eine Neon-PostgreSQL-Datenbank anbinden.
3. Unter **Project Settings → Environment Variables** `DATABASE_URL` für Production und Preview setzen.
4. `TMDB_READ_ACCESS_TOKEN` mit dem TMDb Read-Access-Token für Production und Preview setzen. Alternativ kann `TMDB_API_KEY` als v3-Schlüssel gesetzt werden.
5. Deployen. Die Tabelle `tracker_state` wird beim ersten API-Aufruf automatisch angelegt.

Poster werden für sichtbare Titel über einen serverseitigen Proxy gesucht; TMDb-Zugangsdaten gelangen nicht in den Browser. Die Daten werden pro Browser-Gerät über eine zufällige Geräte-ID gespeichert und zusätzlich lokal zwischengespeichert. Bei einem Datenbankausfall kann die App lokal weiterarbeiten. Die Geräte-ID ist keine Anmeldung: Für Synchronisierung zwischen Geräten und geschützte persönliche Konten ist Authentifizierung nötig.

## Struktur
- `public/index.html` – Einstiegspunkt
- `public/styles.css` – Gestaltung
- `public/js/data.js` – Katalogdaten
- `public/js/app.js` – Oberfläche und Interaktionen
- `api/state.js` – Node.js-API und Datenbankspeicherung
- `package.json` / `vercel.json` – Konfiguration
