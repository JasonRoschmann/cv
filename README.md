# Jason Roschmann – Lebenslauf

[![Prüfung](https://github.com/JasonRoschmann/cv/actions/workflows/pruefung.yml/badge.svg)](https://github.com/JasonRoschmann/cv/actions/workflows/pruefung.yml)
[![gemergte Pull Requests](badge-prs.svg)](https://jasonroschmann.github.io/cv/#github)

[Web-Lebenslauf](https://jasonroschmann.github.io/cv/#werdegang) · [Projektportfolio](https://jasonroschmann.github.io/cv/portfolio-2026.html) · [FlowKI Club und JokerSystems](https://jasonroschmann.github.io/cv/#club)

[Lebenslauf Shopify · PDF, 2 Seiten](Jason_Roschmann_Lebenslauf_Shopify.pdf) · [Portfolio Shopify-Projekte · PDF, 11 Seiten](Jason_Roschmann_Portfolio_Shopify_Projekte.pdf)

## Ablauf

```mermaid
flowchart LR
  Z["Privater Zähler<br/>täglich 05:40 UTC"] -->|pr-stand.json| S["stand.py<br/>stempelt Web, Druck, ATS"]
  Q["HTML, CSS, Markdown"] --> S
  S --> B["Build<br/>Chrome headless + pandoc"]
  B --> P["Prüfung<br/>2 Seiten, Pflichtangaben,<br/>PR-Zahlen, Links, Schriften"]
  P -->|nur bei Grün| C["Bot-Commit auf main"] --> G["GitHub Pages"]
```

- **Bei jedem Pull Request und täglich** baut [`pruefung.yml`](.github/workflows/pruefung.yml) alle PDFs frisch unter Linux und prüft sie mit [`cv_pruefung.py`](scripts/cv_pruefung.py).
- **Nach jedem Push auf `main`** stempelt [`stand.yml`](.github/workflows/stand.yml) die Zahlen, baut die PDFs nur bei geänderten Druckquellen neu (Prüfsumme in `pdf-quellen.sha256`) und committet nur, wenn die Prüfung grün ist.
- **Täglich** aktualisiert [`proof.yml`](.github/workflows/proof.yml) Heatmap und Ship-Feed der Web-Seite (`proof.json`).

## Wie die PR-Zahl entsteht

- **Gezählt** werden Pull Requests, die ich verfasst habe und die gemergt wurden – über die GitHub-Suche `author:JasonRoschmann is:pr is:merged`, private Repositories eingeschlossen. Keine Reviews, keine Commits, keine Hochrechnung.
- **Aufgeteilt** nach Flowki Studio (Teamprojekt), eigenen Repos und Kundenprojekten; `pr-stand.json` enthält nur diese Zahlen und den Verlauf je Tag.
- **Nie veröffentlicht:** Namen privater Repositories, PR-Titel, Links und Kundennamen. Die Zählung läuft außerhalb dieses Repositorys; hier liegt kein Token.
- **Sicherungen:** Der Zähler bricht ab, statt eine falsche Zahl zu veröffentlichen – bei unvollständigen Suchergebnissen, bei einem Rückgang und bei einem gemergten PR in einem nicht zugeordneten Repository.
- **Datum:** Die Web-Seite nennt die letzte Zählung, Druck- und ATS-Fassungen die letzte Änderung der Zahlen.

## Lokal bauen und prüfen

```bash
py -3 scripts/stand.py stempeln     # Zahlen aus pr-stand.json in alle Fassungen
py -3 scripts/build_cv_pdf.py       # PDFs, txt, docx (Edge oder Chrome, pandoc)
py -3 scripts/cv_pruefung.py        # alle PDFs prüfen (Poppler)
for t in scripts/test_*.py; do py -3 "$t"; done   # Selbsttests
```

Nur Python-Standardbibliothek; der Browser ist per `CV_BROWSER` wählbar.
