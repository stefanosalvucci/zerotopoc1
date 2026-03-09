export type AnimalType = 'cane' | 'gatto' | 'cavallo';
export type AnimalStatus = 'smarrito' | 'ritrovato';

export interface Animal {
  id: string;
  nome: string;
  tipo: AnimalType;
  razza: string;
  zona: string;
  descrizione: string;
  contatto: string;
  foto: string;
  stato: AnimalStatus;
  dataSmarrimento: string;
  dataRitrovamento?: string;
}

export interface PetEvent {
  id: string;
  titolo: string;
  descrizione: string;
  esperto: string;
  data: string;
  ora: string;
  luogo: string;
  postiTotali: number;
  iscritti: number;
  categoria: 'prevenzione' | 'formazione' | 'salute' | 'comportamento';
  immagine: string;
}
