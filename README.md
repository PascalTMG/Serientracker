# Film- und Serien-Tracker

Mehrteilige Web-App für Vercel mit Supabase-Login, Profil-PINs, Filtern, Zeitstrahl und IMDb-Suche.

## Lokal starten
Voraussetzungen: Node.js 26 und ein Supabase-Projekt.

```bash
npm install
npx vercel dev
```

Im Supabase SQL Editor `supabase/schema.sql` einmal ausführen. Für lokale Entwicklung eine Datei `.env.local` anlegen:

```env
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
TMDB_READ_ACCESS_TOKEN=...
```

`SUPABASE_SERVICE_ROLE_KEY` bleibt ausschließlich serverseitig und darf niemals mit `NEXT_PUBLIC_`/`VITE_` veröffentlicht oder in den Browser ausgeliefert werden.
Die API akzeptiert alternativ `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`/`SUPABASE_PUBLISHABLE_KEY` sowie `SUPABASE_SECRET_KEY`; Service-/Secret-Key nur als serverseitige Vercel-Variable setzen.

## Auf Vercel bereitstellen
1. Das Supabase-Projekt mit Vercel verbinden und `supabase/schema.sql` im Supabase SQL Editor ausführen.
2. Unter **Project Settings → Environment Variables** `SUPABASE_URL`, `SUPABASE_ANON_KEY` und `SUPABASE_SERVICE_ROLE_KEY` für Production und Preview setzen.
3. In Supabase **Authentication → URL Configuration** die Produktions- und Preview-URLs als erlaubte Redirect-URLs eintragen. E-Mail-Bestätigung kann in den Supabase-Auth-Einstellungen aktiviert bleiben.
4. `TMDB_READ_ACCESS_TOKEN` mit dem TMDb Read-Access-Token für Production und Preview setzen. Alternativ kann `TMDB_API_KEY` als v3-Schlüssel gesetzt werden.
5. Deployen, ein Konto registrieren und die Bestätigungs-E-Mail öffnen, falls Supabase E-Mail-Bestätigung verlangt.

Die App nutzt Supabase Auth für den Konto-Login und serverseitige, HttpOnly-Sitzungscookies. Anmeldung und zuletzt entsperrtes Profil bleiben auf dem jeweiligen Browser bis zu 30 Tage gespeichert; bei einem neuen Browser muss sich der Nutzer anmelden und ein Profil per PIN entsperren. Je Konto gibt es vier getrennte Profile. Beim ersten Öffnen jedes Profils wird eine 4- bis 12-stellige PIN gesetzt; sie wird nur als scrypt-Hash gespeichert. Nach fünf falschen Versuchen wird die PIN-Prüfung für 15 Minuten gesperrt. Der Supabase-Service-Role-Key verbleibt im Backend; Tabellenzugriff aus dem Browser ist durch Berechtigungen und RLS gesperrt.

Gesehene/ungesehene Kästchenstände werden dem angemeldeten Konto und Profil zugeordnet. Änderungen werden zusätzlich mit Profil, Eintrag, Status und Zeitstempel in `tracker_activity` protokolliert. Alte lokale Tracker-Daten werden beim ersten Profilzugriff best-effort importiert; bereits vorhandene Supabase-Einträge werden dabei nicht überschrieben. Vorhandene Datensätze, die ausschließlich in der bisherigen Neon-Datenbank liegen, werden nicht automatisch migriert und bleiben dort unverändert.

Poster werden für sichtbare Titel über einen serverseitigen Proxy gesucht; TMDb-Zugangsdaten gelangen nicht in den Browser. Die sichtbaren Einträge werden automatisch anhand des exakten TMDb-Titel- oder Originaltitel-Treffers abgeglichen. Die App zeigt dann den Originaltitel, verlinkt direkt über die IMDb-ID und ergänzt TMDb-Genres; der Genre-Filter lädt die Genres der aktuellen Reihe. Die Suche liefert außerdem Personen aus Schauspiel, Regie und weiteren TMDb-Abteilungen und kann deren bekannte Filmografie auf Einträge im Katalog abbilden. Titel ohne eindeutigen Treffer bleiben unverändert und bekommen keinen erfundenen IMDb-Link.

Für MCU, DC, Stargate, Star Wars, Doctor Who und Star Trek gibt es eine thematisch gestaltete Timeline. Die Handlungsreihenfolge folgt vorläufig der kuratierten Reihenfolge des jeweiligen Katalogs; Veröffentlichungsdaten kommen von TMDb. Die Reihenfolgen sind noch nicht extern verifiziert und die Kataloge sind nicht vollständig: TMDb stellt keine vollständigen, verlässlichen Universumslisten oder kanonischen Handlungsreihenfolgen für alle Spin-offs und nicht-kanonischen Titel bereit. DC-Einträge aus unterschiedlichen Kontinuitäten sollten als getrennte Zeitlinien betrachtet werden.

## Struktur
- `public/index.html` – Einstiegspunkt
- `public/styles.css` – Gestaltung
- `public/js/data.js` – Katalogdaten
- `public/js/app.js` – Oberfläche und Interaktionen
- `api/auth.js` – Supabase-Login und Sitzung
- `api/profiles.js` – Profile, PIN-Hashes und Profilzugriff
- `api/state.js` – Profilstände und Änderungsverlauf
- `api/supabase.js` – Supabase REST/Auth-Zugriff
- `supabase/schema.sql` – Tabellen, RLS und PIN-Rate-Limit-Funktion
- `package.json` / `vercel.json` – Konfiguration
