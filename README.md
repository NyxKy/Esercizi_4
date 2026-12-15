# api-lab

Progetto Angular realizzato per il laboratorio "Angular chiama un'API: fatti sui gatti e foto della NASA".

## Avvio dopo il clone

1. Entra nella cartella del progetto e installa le dipendenze:
   ```bash
   cd api-lab
   npm install
   ```

2. Crea i file di environment a partire dal file di esempio:
   ```bash
   cp src/environments/environment.example.ts src/environments/environment.ts
   cp src/environments/environment.example.ts src/environments/environment.development.ts
   ```

3. Apri `src/environments/environment.ts` e `src/environments/environment.development.ts` e sostituisci `DEMO_KEY` con la tua chiave personale ottenuta su https://api.nasa.gov.

4. Avvia il server di sviluppo:
   ```bash
   ng serve
   ```
