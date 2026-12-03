export interface ParticleSpec {
  x: number;
  size: number;
  duration: number;
  delay: number;
  maxOpacity: number;
  drift: number;
}

export interface ParticleProps {
  spec: ParticleSpec;
  yBottom: number;
  yTop: number;
  color: string;
  active: boolean;
}

export interface ParticulasEnergiaProps {
  count: number;
  x0: number;
  x1: number;
  yBottom: number;
  yTop: number;
  seed: number;
  color: string;
  active: boolean;
  minSize?: number;
  maxSize?: number;
}
