// CONFIGURAZIONE SUPABASE
// Sostituisci queste stringhe con i tuoi dati reali di Supabase!
const SUPABASE_URL = "https://olvquizlaihewnksospj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sdnF1aXpsYWloZXdua3Nvc3BqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2OTYyNjIsImV4cCI6MjA5NTI3MjI2Mn0.x0GbFpLbjdG04Caca9IILBLDa4eKGIvmzd7YD-UkJfY";

// Inizializziamo il client Supabase
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Catturiamo il form HTML
const form = document.getElementById('dataForm');
const statusText = document.getElementById('status');

// Gestiamo l'evento di invio del form
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Impedisce il ricaricamento della pagina
    
    statusText.innerText = "Invio in corso...";
    statusText.style.color = "orange";

    // Recuperiamo i dati inseriti dall'utente nei campi input
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const messaggio = document.getElementById('messaggio').value;

    try {
        // Inseriamo i dati nella tabella "contatti" di Supabase
        const { data, error } = await supabaseClient
            .from('contatti') // Nome esatto della tabella creata online
            .insert([
                { nome: nome, email: email, messaggio: messaggio }
            ]);

        if (error) throw error;

        // Se tutto va a buon fine
        statusText.innerText = "Dati salvati con successo!";
        statusText.style.color = "green";
        form.reset(); // Svuota il modulo

    } catch (error) {
        // Se c'è un errore (es. permessi RLS bloccati)
        console.error("Errore:", error);
        statusText.innerText = "Errore durante l'invio: " + error.message;
        statusText.style.color = "red";
    }
});