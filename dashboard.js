// CONFIGURAZIONE SUPABASE
// Inserisci le tue credenziali reali qui sotto
const SUPABASE_URL = "https://olvquizlaihewnksospj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sdnF1aXpsYWloZXdua3Nvc3BqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2OTYyNjIsImV4cCI6MjA5NTI3MjI2Mn0.x0GbFpLbjdG04Caca9IILBLDa4eKGIvmzd7YD-UkJfY";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Funzione per recuperare i dati dal database
async function caricaDati() {
  const corpoTabella = document.getElementById("tabella-dati");

  try {
    // Chiediamo a Supabase tutti i dati della tabella 'contatti' ordinati per ID
    const { data, error } = await supabaseClient.from("contatti").select("*").order("id", { ascending: true });

    if (error) throw error;

    // Puliamo la tabella dalla scritta "Caricamento..."
    corpoTabella.innerHTML = "";

    if (data.length === 0) {
      corpoTabella.innerHTML = `<tr><td colspan="4" style="text-align:center;">Nessun dato presente nel database.</td></tr>`;
      return;
    }

    // Cicliamo i dati ricevuti e creiamo le righe della tabella
    data.forEach((utente) => {
      const riga = document.createElement("tr");

      riga.innerHTML = `
        <td>${utente.id}</td>
        <td>${utente.nome}</td>
        <td>${utente.email}</td>
        <td>${utente.messaggio}</td>
        <td>
            <button onclick="eliminaRiga(${utente.id})" style="background-color: #ff4d4d; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer;">Elimina</button>
        </td>
    `;
      corpoTabella.appendChild(riga);
    });
  } catch (error) {
    console.error("Errore durante il recupero dei dati:", error);
    corpoTabella.innerHTML = `<tr><td colspan="4" style="text-align:center; color:red;">Errore: ${error.message}</td></tr>`;
  }
}
// Funzione per eliminare una riga dal database
async function eliminaRiga(id) {
  if (confirm("Sei sicuro di voler eliminare questo messaggio?")) {
    try {
      const { error } = await supabaseClient.from("contatti").delete().eq("id", id); // Elimina la riga dove l'ID corrisponde

      if (error) throw error;

      // Ricarica la tabella aggiornata
      caricaDati();
    } catch (error) {
      console.error("Errore durante l'eliminazione:", error);
      alert("Errore durante l'eliminazione: " + error.message);
    }
  }
}
// Avvia la funzione non appena la pagina viene aperta
caricaDati();
