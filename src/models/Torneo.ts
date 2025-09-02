import type { IIdentificable } from "../interfaces/IIdentificable";
import { Partido } from "./Partido";

export class Torneo implements IIdentificable {
  private partidos: Partido[] = [];
  constructor(public readonly id: string, public nombre: string) { }

  public programarPartido(partido: Partido): void {
    this.partidos.push(partido);
    console.log(`Partido programado en ${this.nombre}: ${partido.toString()}`);
  }

  public buscarPartido(id: string): Partido | undefined {
    return this.partidos.find(p => p.id === id);
  }

  public listarPartidos(): string {
    if (this.partidos.length === 0) {
      return `No hay partidos programados en el torneo ${this.nombre}.`;
    }
    return `
--- Torneo: ${this.nombre} ---
${this.partidos.map(p => p.toString()).join('\n')}
-----------------------------
    `;
  }
}
