# Risposte alle domande — Laboratorio `api-lab`

1. **A che cosa serve `provideHttpClient()` e in quale file si scrive?**
   `provideHttpClient()` registra e configura il client HTTP (`HttpClient`) per l'intera applicazione Angular (ad esempio per poter aggiungere interceptor in futuro). Si scrive nell'array `providers` di `appConfig` nel file `src/app/app.config.ts`.

2. **Perché `getFact()` restituisce un `Observable<CatFact>` e non direttamente un `CatFact`? In quale momento parte davvero la richiesta?**
   La chiamata HTTP è asincrona: il dato non è disponibile subito. `Observable<CatFact>` rappresenta un flusso asincrono che emetterà il risultato tipizzato quando il server risponderà. Gli `Observable` di `HttpClient` sono *cold* (pigri): la richiesta parte solo quando un componente chiama `.subscribe()`.

3. **Perché `fatto`, `loading` ed `errore` sono signal? Che cosa rischieresti usando proprietà semplici?**
   In Angular zoneless con componenti `OnPush`, Angular aggiorna la vista in modo affidabile quando cambia un signal letto nel template. Con proprietà semplici, una risposta HTTP asincrona potrebbe arrivare senza notificare il componente, lasciando la pagina vuota o non aggiornata finché non avviene un altro evento (come un clic).

4. **Descrivi la richiesta a `catfact.ninja` vista nella scheda Network: metodo, stato, `Content-Type`, durata. Che cosa è cambiato in modalità Offline e che cosa significa lo stato `0`?**
   - **Metodo:** `GET` verso `https://catfact.ninja/fact`
   - **Stato:** `200 OK`
   - **`Content-Type`:** `application/json`
   - **Durata:** qualche decina/centinaio di millisecondi a seconda della rete
   - **In modalità Offline:** la richiesta fallisce prima di raggiungere il server, lo stato diventa `0` e compare l'alert `Impossibile caricare il fatto: Http failure response for https://catfact.ninja/fact: 0 undefined`. Lo stato `0` indica "nessuna risposta" (errore di rete o connessione assente: la risposta HTTP non è mai arrivata dal server).

5. **Perché `ng g environments` crea due file? Quale usa `ng serve` e quale `ng build`?**
   Crea due file per separare la configurazione di sviluppo da quella di produzione grazie a `fileReplacements` in `angular.json`. `ng serve` usa la configurazione `development` e compila `src/environments/environment.development.ts` al posto di `environment.ts`; `ng build` (produzione) usa `src/environments/environment.ts`. Nel codice si importa sempre `environment`.

6. **Perché i due file di environment sono nel `.gitignore` e `environment.example.ts` no? Che cosa deve fare chi clona il tuo repository per avviare l'app?**
   I due file di environment contengono la chiave API personale, che è una credenziale e non va pubblicata su GitHub. `environment.example.ts` non contiene segreti ma mostra la struttura attesa e va committato come modello. Chi clona il repository deve installare le dipendenze (`npm install`), copiare `src/environments/environment.example.ts` in `src/environments/environment.ts` e `src/environments/environment.development.ts`, e sostituire `DEMO_KEY` con la propria chiave personale prima di eseguire `ng serve`.

7. **Che cosa fa `HttpParams` e perché si scrive `params = params.set(...)` invece di `params.set(...)`?**
   `HttpParams` costruisce e codifica i parametri della query string dell'URL (es. `?api_key=...&date=...`). È una classe immutabile: `.set(...)` non modifica l'istanza esistente ma ne restituisce una nuova. Senza riassegnare `params = params.set(...)`, il parametro aggiunto andrebbe perso.

8. **Quali codici di stato gestisce la pagina NASA e quale situazione corrisponde a ciascuno?**
   - `0`: nessuna risposta dal server (rete assente o server non raggiungibile).
   - `400` (*Bad Request*): data non valida (fuori dall'intervallo tra il 16 giugno 1995 e oggi).
   - `403` (*Forbidden*): chiave API non valida.
   - `404` (*Not Found*): nessuna foto trovata per la data richiesta.
   - `429` (*Too Many Requests*): limite orario di richieste della chiave superato.
   - `default`: qualsiasi altro codice HTTP inatteso.

9. **Perché a scuola la `DEMO_KEY` si esaurisce molto prima che a casa?**
   Il limite della `DEMO_KEY` è calcolato per indirizzo IP. A scuola tutti i computer dell'aula/istituto escono su Internet con lo stesso indirizzo IP pubblico condiviso, quindi le richieste di tutti gli studenti si sommano e consumano il limite in pochi minuti.

10. **La tua chiave è fuori da GitHub ma visibile nella scheda Network. È un problema? In quali casi sì e come si risolve?**
    Sì, se la chiave è associata a un servizio a pagamento, a quote strette o a dati privati, perché qualsiasi utente che apre l'app nel browser può leggerla nella scheda Network e riutilizzarla. Per mantenerla davvero segreta va tenuta sul lato server, creando un backend (ad esempio in Flask) che fa da intermediario tra il frontend Angular e l'API esterna.

---

### Risposta aggiuntiva (Prova tu livello 3)
Se al posto di `getSettimana` (che usa `start_date` ed `end_date` in una sola chiamata) si usasse `forkJoin` di RxJS con sette chiamate separate a `getApod`, si consumerebbero **7 richieste** dal limite orario della chiave invece di **1 sola richiesta**.
