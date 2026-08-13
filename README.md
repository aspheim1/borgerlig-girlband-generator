# Borgerlig Girlband Generator

En dansk satiregenerator for borgerlige floskler om kvinder. Brugeren vælger
et emne og et niveau af "associationsflom"; generatoren vælger derefter en
tilfældig retorisk struktur og producerer en ny udtalelse.

## Lokal udvikling

Projektet kræver Node.js 22.13 eller nyere.

```bash
npm install
npm run dev
```

Åbn den lokale adresse, som terminalen viser.

## Produktionskontrol

```bash
npm run build
```

## Vigtigste filer

- `app/page.tsx`: generatorens tekster og funktionalitet
- `app/globals.css`: design og mobiltilpasning
- `app/layout.tsx`: titel og metadata
- `public/`: statiske filer
- `.openai/hosting.json`: kobling til det eksisterende ChatGPT Sites-projekt

## Upload til GitHub

Pak ZIP-filen ud, åbn den ønskede GitHub-repository, vælg **Add file → Upload
files**, og upload indholdet af denne mappe. Upload filerne og mapperne, ikke
selve ZIP-filen.

`node_modules`, build-output, cache og lokal Git-historik er bevidst udeladt.

## Status

Dette er kildekoden til den aktuelle version af Borgerlig Girlband Generator.
