const ESPERA_MS = 3000;
const suscriptores = new Set();

let servidorDespierto = false;
let pendientes = 0;
let temporizador = null;
let lento = false;

const notificar = (valor) => {
  if (lento === valor) return;
  lento = valor;
  suscriptores.forEach((fn) => fn(lento));
};

export const suscribirServidorLento = (fn) => {
  suscriptores.add(fn);
  fn(lento);
  return () => suscriptores.delete(fn);
};

export const inicioPeticion = () => {
  if (servidorDespierto) return;
  pendientes++;
  if (!temporizador) {
    temporizador = setTimeout(() => notificar(true), ESPERA_MS);
  }
};

export const finPeticion = (respondio) => {
  if (servidorDespierto) return;
  pendientes = Math.max(0, pendientes - 1);
  if (respondio) servidorDespierto = true;
  if (respondio || pendientes === 0) {
    clearTimeout(temporizador);
    temporizador = null;
    notificar(false);
  }
};
