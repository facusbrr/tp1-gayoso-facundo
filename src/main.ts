import { Jugador } from "./models/Jugador";
import { Equipo } from "./models/Equipo";
import { Futbol } from "./models/Futbol";
import { Basquet } from "./models/Basquet";
import { Partido } from "./models/Partido";
import { Torneo } from "./models/Torneo";
import { Deporte } from "./models/Deporte";

// Función para generar un ID único usando Date y Math.random
function generarId(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
}

const futbol = new Futbol();
const basquet = new Basquet();

const messi = new Jugador(generarId(), "Lionel Messi", "36");
const dibu = new Jugador(generarId(), "Dibu Martínez", "31");
const lebron = new Jugador(generarId(), "LeBron James", "38");
const curry = new Jugador(generarId(), "Stephen Curry", "35");

console.log("\n--- Configurando Equipos ---");
const equipoFutbolA = new Equipo(generarId(), "Argentina", []);
equipoFutbolA.agregarJugador(messi);
equipoFutbolA.agregarJugador(dibu);

console.log(`${equipoFutbolA.nombre} tiene ${equipoFutbolA.cantidad} jugadores.`);
equipoFutbolA.agregarJugador(messi);

const equipoBasquetA = new Equipo(generarId(), "Lakers", []);
equipoBasquetA.agregarJugador(lebron);
equipoBasquetA.agregarJugador(curry);

const equipoFutbolB_Invalido = new Equipo(generarId(), "Resto del Mundo", []);
for (let i = 0; i < 12; i++) {
  equipoFutbolB_Invalido.agregarJugador(new Jugador(generarId(), `Jugador Random ${i + 1}`, "25"));
}

console.log("\n--- Demostración de Polimorfismo con validar() ---");
const deportes: Deporte[] = [futbol, basquet];
const equipoPrueba = new Equipo(generarId(), "Equipo de Prueba", []);
for (let i = 0; i < 6; i++) {
  equipoPrueba.agregarJugador(new Jugador(generarId(), `Jugador ${i + 1}`, "20"));
}

deportes.forEach(deporte => {
  const esValido = deporte.validar(equipoPrueba);
  console.log(`¿El ${equipoPrueba.nombre} (${equipoPrueba.cantidad} jugadores) es válido para ${deporte.nombre}? -> ${esValido ? 'SÍ' : 'NO'}`);
});

console.log("\n--- Creando y Jugando Partidos ---");
const torneo = new Torneo(generarId(), "Copa Inter-Deportes");

const partidoFutbol = new Partido(generarId(), equipoFutbolA, new Equipo(generarId(), "Brasil", []), futbol);
const partidoBasquet = new Partido(generarId(), equipoBasquetA, new Equipo(generarId(), "Warriors", []), basquet);

torneo.programarPartido(partidoFutbol);
torneo.programarPartido(partidoBasquet);

try {
  partidoFutbol.jugar();
} catch (error) {
  if (error instanceof Error) {
    console.error(error.message);
  } else {
    let partidoInvalido: Partido;
    try {
      partidoInvalido = new Partido(generarId(), equipoFutbolA, equipoFutbolB_Invalido, futbol);
      partidoInvalido.jugar();
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error esperado: ${error.message}`);
      } else {
        console.error(`Error esperado: ${error}`);
      }
    }

  }
  console.error(`Error esperado: ${(error as Error).message}`);
}

console.log("\n--- Estado Final del Torneo ---");
console.log(torneo.listarPartidos());
