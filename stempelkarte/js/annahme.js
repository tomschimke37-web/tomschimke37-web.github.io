/* Adresse des eigenen Empfängers (Google Apps Script, Code in annahme.gs.txt). Leer: Versand ohne Bilder über Web3Forms. */
window.SK_ANNAHME='';
document.querySelectorAll('[data-bilder]').forEach(e=>e.hidden=(e.dataset.bilder==='ja')!==!!SK_ANNAHME);
