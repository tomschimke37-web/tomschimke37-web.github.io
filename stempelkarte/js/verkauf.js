/* Schalter für den Selbstkauf. Erst auf true stellen, wenn das Konto-Portal unter der eigenen Domain läuft und eine Testzahlung geklappt hat. */
window.SK_VERKAUF={an:false,portal:'https://admin.stempelkumpel.de/'};
/* ?probe zeigt die Verkaufsansicht vorab, zum Prüfen */
if(new URLSearchParams(location.search).has('probe'))SK_VERKAUF.an=true;
document.querySelectorAll('[data-an]').forEach(e=>e.hidden=!SK_VERKAUF.an);
document.querySelectorAll('[data-aus]').forEach(e=>e.hidden=SK_VERKAUF.an);
