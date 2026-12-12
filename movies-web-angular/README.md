# Tutorial al primo avvio del progetto Movies

Questo progetto è stato fatto utilizzando come tecnologie:

- **Frontend:** Angular
- **Backend:** Django (Django REST Framework)

Di seguito il tutorial passo passo per fare il primo avvio del progetto.

> Il tutorial parte dal momento in cui hai già scaricato **entrambe le repository** (frontend e backend). Nei comandi le cartelle sono chiamate `movies-backend` e `movies-frontend`: sostituiscile con i nomi reali delle tue cartelle. Ecco il link per scaricare la parte di backend [BackEnd](https://github.com/FrancescoSt/movies-api-drf.git)

---

## 0. Prerequisiti

Prima di iniziare, assicurati di avere installato:

| Strumento | Versione consigliata | Comando per verificare |
|-----------|----------------------|------------------------|
| Python    | 3.10 o superiore     | `python --version`     |
| pip       | incluso con Python   | `pip --version`        |
| Node.js   | 18 o superiore (LTS) | `node --version`       |
| npm       | incluso con Node.js  | `npm --version`        |
| Angular CLI | compatibile con il progetto | `ng version`  |

Se manca la Angular CLI, installala globalmente:

```bash
npm install -g @angular/cli
```

---

## 1. Avvio del Backend (Django)

### 1.1 Entra nella cartella del backend

```bash
cd movies-backend
```

### 1.2 Crea l'ambiente virtuale

```bash
python -m venv .venv
```

### 1.3 Attiva l'ambiente virtuale

**Windows (PowerShell / CMD):**

```bash
.venv\scripts\Activate
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

Se è attivo, all'inizio della riga del terminale vedrai `(.venv)`.

### 1.4 Installa le dipendenze

```bash
pip install -r requirements.txt
```

### 1.5 Applica le migrazioni al database

```bash
python manage.py migrate
```

Questo comando crea il database (di default `db.sqlite3`) e tutte le tabelle necessarie.

### 1.6 Crea un utente amministratore

```bash
python manage.py createsuperuser
```

Inserisci username, email (facoltativa) e password. Ti servirà per accedere al pannello di amministrazione, alle API protette e per aggiungere i canali di streaming dall'app (solo un admin può farlo).

### 1.7 Avvia il server

```bash
python manage.py runserver
```

Il backend sarà disponibile su:

- **API:** <http://127.0.0.1:8000/>
- **Pannello admin:** <http://127.0.0.1:8000/admin/>

> ⚠️ Lascia questo terminale aperto: se lo chiudi, il backend si ferma.

---

## 2. Avvio del Frontend (Angular)

Apri una nuova **finestra del tuo IDE** utilizzato (il backend deve restare acceso nell'altro).

### 2.1 Entra nella cartella del frontend

```bash
cd movies-frontend
```

### 2.2 Installa le dipendenze

```bash
npm install
```

Verrà creata la cartella `node_modules`. L'operazione può richiedere qualche minuto.

### 2.3 Avvia il server di sviluppo

```bash
ng serve
```

In alternativa:

```bash
npm start
```

Il frontend sarà disponibile su:

- **App:** <http://localhost:4200/>

---

## Avvii successivi

Dopo il primo avvio non serve ripetere tutto. Basta:

**Backend:**

```bash
cd movies-backend
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS / Linux
python manage.py runserver
```

**Frontend:**

```bash
cd movies-frontend
ng serve
```

Riesegui `pip install -r requirements.txt`, `npm install` o `python manage.py migrate` solo se qualcuno ha aggiunto nuove dipendenze o nuovi modelli al progetto.
