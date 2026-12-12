# Movies Web – Tutorial al primo avvio

Questo progetto è stato fatto utilizzando come tecnologie:

- **Frontend:** Angular (cartella `movies-web-angular`)
- **Backend:** Django REST Framework (cartella `movies-api-drf`)

Frontend e backend si trovano nella **stessa repository**: basta scaricarla una volta sola.

Di seguito il tutorial passo passo per scaricare il progetto e fare il primo avvio.

---

## 0. Prerequisiti

Prima di iniziare, assicurati di avere installato:

| Strumento   | Versione consigliata        | Comando per verificare |
|-------------|-----------------------------|------------------------|
| Git         | qualsiasi versione recente  | `git --version`        |
| Python      | 3.10 o superiore            | `python --version`     |
| pip         | incluso con Python          | `pip --version`        |
| Node.js     | 18 o superiore (LTS)        | `node --version`       |
| npm         | incluso con Node.js         | `npm --version`        |
| Angular CLI | compatibile con il progetto | `ng version`           |

Se manca la Angular CLI, installala globalmente:

```bash
npm install -g @angular/cli
```

---

## 1. Scarica il progetto

Apri il terminale nella cartella in cui vuoi salvare il progetto e lancia:

```bash
git clone https://github.com/FrancescoSt/Movies-Web.git
cd Movies-Web
```

Dentro troverai due cartelle:

```
Movies-Web/
├── movies-api-drf/       ← backend (Django)
└── movies-web-angular/   ← frontend (Angular)
```

> In alternativa puoi scaricare lo ZIP dalla pagina GitHub (pulsante verde **Code → Download ZIP**) ed estrarlo.

---

## 2. Avvio del Backend (Django)

### 2.1 Entra nella cartella del backend

```bash
cd movies-api-drf
```

### 2.2 Crea l'ambiente virtuale

```bash
python -m venv .venv
```

### 2.3 Attiva l'ambiente virtuale

**Windows (PowerShell / CMD):**

```bash
.venv\scripts\Activate
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

Se è attivo, all'inizio della riga del terminale vedrai `(.venv)`.

### 2.4 Installa le dipendenze

```bash
pip install -r requirements.txt
```

### 2.5 Crea il file `.env`

Le chiavi segrete non sono salvate nella repository: vanno messe in un file `.env` che crei tu.

1. Nella cartella `movies-api-drf` copia il file `.env.example` e rinomina la copia in `.env`.

   **Windows (CMD):**

   ```bash
   copy .env.example .env
   ```

   **macOS / Linux:**

   ```bash
   cp .env.example .env
   ```

2. Genera una `SECRET_KEY` nuova con questo comando:

   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```

3. Apri il file `.env` e incolla la chiave generata tra gli apici:

   ```
   SECRET_KEY='incolla-qui-la-chiave-generata'
   ```

Le righe `GOOGLE_OAUTH2_KEY` e `GOOGLE_OAUTH2_SECRET` servono solo per il login con Google: puoi lasciarle vuote e il resto del progetto funziona normalmente.

> ⚠️ Il file `.env` non va mai caricato su GitHub: è già escluso dal `.gitignore`.

### 2.6 Applica le migrazioni al database

```bash
python manage.py migrate
```

Questo comando crea il database (`db.sqlite3`) e tutte le tabelle necessarie.

### 2.7 Crea un utente amministratore

```bash
python manage.py createsuperuser
```

Inserisci username, email (facoltativa) e password. Ti servirà per accedere al pannello di amministrazione, alle API protette e per aggiungere i canali di streaming dall'app (solo un admin può farlo).

### 2.8 Avvia il server

```bash
python manage.py runserver
```

Il backend sarà disponibile su:

- **API:** <http://127.0.0.1:8000/>
- **Pannello admin:** <http://127.0.0.1:8000/admin/>

> ⚠️ Lascia questo terminale aperto: se lo chiudi, il backend si ferma.

---

## 3. Avvio del Frontend (Angular)

Apri un **nuovo terminale** (il backend deve restare acceso nell'altro) e torna nella cartella principale `Movies-Web`.

### 3.1 Entra nella cartella del frontend

```bash
cd movies-web-angular
```

### 3.2 Installa le dipendenze

```bash
npm install
```

Verrà creata la cartella `node_modules`. L'operazione può richiedere qualche minuto.

### 3.3 Avvia il server di sviluppo

```bash
ng serve
```

Se il comando `ng` non viene riconosciuto, usa `npm start`.

Il frontend sarà disponibile su:

- **App:** <http://localhost:4200/>

Apri l'indirizzo nel browser, registrati oppure accedi con l'utente amministratore creato al punto 2.7.

---

## Avvii successivi

Dopo il primo avvio non serve ripetere tutto. Basta aprire due terminali nella cartella `Movies-Web`.

**Terminale 1 – Backend:**

```bash
cd movies-api-drf
.venv\scripts\Activate        # Windows
# source .venv/bin/activate   # macOS / Linux
python manage.py runserver
```

**Terminale 2 – Frontend:**

```bash
cd movies-web-angular
ng serve
```

Riesegui `pip install -r requirements.txt`, `npm install` o `python manage.py migrate` solo se qualcuno ha aggiunto nuove dipendenze o nuovi modelli al progetto.

Per scaricare le ultime modifiche dalla repository:

```bash
git pull
```
