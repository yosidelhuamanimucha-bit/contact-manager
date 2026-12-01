// Promesa personalizada para simular el inicio de la aplicación.
export function initializeApp(duration = 3000) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(false), duration);
  });
}

// Simulación solicitada en el Laboratorio 05: 70 % de éxito por defecto.
export const loadAppData = (successRate = 0.5, duration = 1000) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < successRate) {
        resolve(false);
      } else {
        reject(true);
      }
    }, duration);
  });
