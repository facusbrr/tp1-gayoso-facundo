import type { ICompetidor } from "../interfaces/ICompetidor";
import type { Jugador } from "./Jugador";


export class Equipo implements ICompetidor {

  constructor(
    public readonly id: string,
    public readonly nombre: string,
    private readonly jugadores: Jugador[]
  ) { }

  listarIntegrantes(): string[] {
    return this.jugadores.map(j => j.nombre)
  }

  agregarJugador(jugador: Jugador) {
    const nuevoJugador = this.jugadores.push(jugador)

    return console.log(`El jugador: ${nuevoJugador} se agrego correctamente`)
  }

  toString(): string {
    return `El equipo: ${this.nombre} tiene estos jugadores: ${this.cantidad}`
  }

  get cantidad() {
    return this.jugadores.length
  }

}
