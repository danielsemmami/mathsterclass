import { useSyncExternalStore } from 'react'
import { dayKey } from './progress'

/*
  Sul telefono l'app resta aperta per giorni. La data si ricontrolla quando si torna
  a guardarla e una volta al minuto, così a mezzanotte cambia senza ricaricare.
*/
function ascolta(cambia: () => void) {
  document.addEventListener('visibilitychange', cambia)
  window.addEventListener('pageshow', cambia)
  window.addEventListener('focus', cambia)
  const id = window.setInterval(cambia, 60_000)
  return () => {
    document.removeEventListener('visibilitychange', cambia)
    window.removeEventListener('pageshow', cambia)
    window.removeEventListener('focus', cambia)
    window.clearInterval(id)
  }
}
const adesso = () => dayKey()

/** Il giorno di oggi. Chi lo usa si ridisegna quando cambia. */
export const useOggi = () => useSyncExternalStore(ascolta, adesso)
