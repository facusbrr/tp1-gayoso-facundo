import type { Equipo } from "./Equipo";

export abstract class Deporte {
  constructor(
    public readonly nombre: string,
    public readonly maxPorEquipo: number,
  ) { }

  validar(equipo: Equipo) {
    return `Si es un equipo: ${equipo}`
  }
}
