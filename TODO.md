# TODO — IRONFIT Ribera

Tutti i valori si inseriscono in `data/gym.ts` (unica fonte di verità).

## Dati da chiedere al cliente

### Contatti
- [x] Indirizzo: Via Lombardia 71, 92016 Ribera (AG)
- [ ] Coordinate GPS (`[LAT]`, `[LNG]`) e link Google Maps (`[LINK GOOGLE MAPS]`)
- [ ] Telefono (`[TELEFONO]`)
- [ ] Numero WhatsApp, formato 39… (`[NUMERO WHATSAPP, formato 39...]`)
- [ ] Email (`[EMAIL]`) — anche come `CONTACT_TO_EMAIL` per il form
- [ ] Instagram (`[INSTAGRAM]`), Facebook (`[FACEBOOK]`, opzionale)

### Team (5 trainer)
- [x] Nomi (sinistra → destra): Gloria, Francesco, Angelo, Simone, Desiree
- [ ] Ruolo, specialità e bio: **provvisori** (scritti da noi), da far confermare/riscrivere a ciascuno
- [ ] Certificazioni (`[CERTIFICAZIONE]`, nascoste finché placeholder), Instagram personale (`[INSTAGRAM]`)
- [ ] Conferma dei tag del quiz per ogni trainer (provvisori; Desiree ha il tag `pilates`)
- [ ] Chi tiene Boxe, Pilates e Functional? → `coach` in `schedule.classes`

### Orari
- [x] Orari di apertura: lun–ven 8:30–22, sab 9–14, dom 9–13
- [x] Calendario corsi reale (PDF "IRONFIT CORSI") inserito
- [ ] Coach e livello per ogni lezione (non presenti nel PDF) → `coach` / `level` in `schedule.classes`
- [x] Sabato (e domenica): nessun corso, confermato
- [x] Corsi "al momento solo Pilates, Boxe e Functional": niente yoga → /yoga diventa /pilates (redirect 308), Boxe aggiunta ai Servizi
- [ ] Yogalates (2 lezioni nel PDF, mar/gio 8:30) si fa ancora? Il cliente ha nominato solo Pilates, Boxe e Functional
- [ ] Nutrizione: il servizio esiste davvero? Non era tra quelli nominati dal cliente
- [ ] WOD del giorno: chi lo aggiorna e come (oggi a mano in `gym.wod`)

### Numeri (trust bar)
- [x] 600 m² (indoor + outdoor), aperti 7 giorni su 7
- [x] 5 trainer qualificati; stat "macchinari Panatta" rimossa (scelta)

### FAQ (`[DA CONFERMARE]`)
- [x] Certificato medico: obbligatorio (tipo non specificato: non lo scriviamo)
- [ ] Abbonamento solo corsi (Functional, Pilates, Boxe)?
- [x] Personal: lezioni private 1 a 1, confermato
- [ ] Consulenza nutrizione: modalità e costi
- [ ] Parcheggio vicino alla palestra?

### Recensioni
- [ ] Valutazione e numero recensioni Google (`googleRating`, `googleCount`; ora non impostati)
- [ ] Link "lascia una recensione" (`[LINK RECENSIONI GOOGLE]`)
- [ ] Eventuali recensioni da citare (testo reale, con consenso)

### Legale
- [ ] Ragione sociale (`[RAGIONE SOCIALE]`) e P.IVA (`[P.IVA]`)
- [ ] Testi Privacy Policy e Cookie Policy (servizio professionale, es. iubenda) → poi `legal.pagesReady = true`
- [ ] Link crediti OSTOIA&CO (`[URL OSTOIA]`)

### Prezzi (sezione rimossa per scelta)
- [ ] Fascia di prezzo solo per JSON-LD (`[FASCIA DI PREZZO]`), opzionale

### Pagine /pilates e /nutrizione
- [ ] Approvare i testi editoriali (benefici Pilates, "per chi è", obiettivi e focus nutrizione) in `yogaPage` / `nutritionPage`
- [ ] Confermare il percorso nutrizione (3 passi) → `nutritionPage.stepsConfirmed = true`
- [ ] Chi segue la nutrizione (nome/qualifica del professionista)? Oggi non mostrato
- [ ] Foto reali di Boxe, Pilates e Nutrizione: oggi nei Servizi ci sono foto stock Unsplash PROVVISORIE (`assets/stock/README.md`)

## Prossimi passi tecnici
1. Completare le pagine legali appena arriva il testo.
2. QA completo: Lighthouse mobile su build di produzione, tutti i breakpoint (375/768/1024/1440/1920), accessibilità (tastiera, screen reader), validazione SEO/JSON-LD (Rich Results Test).
3. Deploy su Vercel.
4. Collegare il DNS di ironfitribera.it.
5. Variabili Resend su Vercel: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (dominio verificato); inviare un messaggio di prova.
6. Google Search Console: verificare il dominio e inviare `/sitemap.xml`.
7. Collegare il Google Business Profile (link mappe, recensioni, `hasMap`).

## Problemi noti
- Lighthouse mobile Performance ~83–88 (Accessibility/Best Practices/SEO 100): il limite è il runtime Next/React (~120 KB gz). Da rimisurare in produzione su Vercel.
- Rate limit del form in memoria: per istanza, si azzera ai riavvii (ok per un sito piccolo; valutare Turnstile/Upstash se arriva spam).
- FAQ: animazione di altezza (eccezione voluta alla regola transform/opacity).
- Galleria filtrata con numero dispari di foto può lasciare una cella vuota in fondo.
- Ritratti del team non gradati (il grade nero/rosso rende la pelle grigia).
- Il WOD e la sua data vanno aggiornati a mano.
- `.verify/` contiene script di test locali non versionati; alcuni puntano ancora a localhost:3100 (usare `BASE=http://localhost:3000/`).
