import type { IIdentificable } from "../interfaces/IIdentificable";

export class Jugador implements IIdentificable {
  public posicion?: string

  constructor(
    public readonly id: string,
    public readonly nombre: string,
    public readonly edad: string
  ) {
  }

  toString(): string {
    return `El jugador con nombre: ${this.nombre} y tiene edad: ${this.edad} `
  }
}
