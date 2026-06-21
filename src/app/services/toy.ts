import { Injectable } from '@angular/core';
import { Toy } from '../models/toy';

@Injectable({
  providedIn: 'root'
})
export class ToyService {
  private toys: Toy[] = [
    {
      id: 1,
      name: 'Drvena slagalica životinje',
      description: 'Šarena slagalica sa životinjama za razvoj motorike i logike.',
      type: 'Slagalica',
      age: '3+',
      targetGroup: 'Svi',
      productionDate: '2025-02-10',
      price: 1200,
      reviews: ['Odlična za malu decu.', 'Kvalitetna i bezbedna igračka.']
    },
    {
      id: 2,
      name: 'Plišana kuca',
      description: 'Mekana plišana igračka pogodna za spavanje i igru.',
      type: 'Plišana igračka',
      age: '1+',
      targetGroup: 'Svi',
      productionDate: '2025-03-18',
      price: 1800,
      reviews: ['Veoma mekana.', 'Dete je obožava.']
    },
    {
      id: 3,
      name: 'Set kockica Grad',
      description: 'Kockice za pravljenje kuća, ulica i vozila.',
      type: 'Kockice',
      age: '5+',
      targetGroup: 'Svi',
      productionDate: '2024-11-05',
      price: 3500,
      reviews: ['Mnogo delova.', 'Dobro za kreativnu igru.']
    },
    {
      id: 4,
      name: 'Slikovnica Vesela šuma',
      description: 'Ilustrovana slikovnica sa kratkim pričama o šumskim životinjama.',
      type: 'Slikovnica',
      age: '2+',
      targetGroup: 'Svi',
      productionDate: '2025-01-12',
      price: 900,
      reviews: ['Lepe ilustracije.', 'Kratke i jasne priče.']
    },
    {
      id: 5,
      name: 'Akciona figura Super robot',
      description: 'Figura robota sa pokretnim rukama i nogama.',
      type: 'Figura',
      age: '6+',
      targetGroup: 'Dečak',
      productionDate: '2024-09-20',
      price: 2200,
      reviews: ['Čvrsta plastika.', 'Lepo izgleda.']
    },
    {
      id: 6,
      name: 'Lutka Mila',
      description: 'Lutka sa dodatnom garderobom i četkom za kosu.',
      type: 'Lutka',
      age: '4+',
      targetGroup: 'Devojčica',
      productionDate: '2025-04-01',
      price: 2600,
      reviews: ['Lepa lutka.', 'Dobija se dosta dodataka.']
    },
    {
      id: 7,
      name: 'Mini kuhinja set',
      description: 'Set za igru kuvanja sa tanjirićima, šerpom i priborom.',
      type: 'Set za igru',
      age: '3+',
      targetGroup: 'Svi',
      productionDate: '2024-12-15',
      price: 3100,
      reviews: ['Deca se dugo igraju.', 'Dobar kvalitet.']
    },
    {
      id: 8,
      name: 'Auto na daljinski',
      description: 'Mali automobil na daljinsko upravljanje.',
      type: 'Vozilo',
      age: '6+',
      targetGroup: 'Dečak',
      productionDate: '2025-05-11',
      price: 4200,
      reviews: ['Brz i zabavan.', 'Baterija solidno traje.']
    },
    {
      id: 9,
      name: 'Magnetna tabla za crtanje',
      description: 'Tabla za crtanje i brisanje, idealna za kreativnu igru.',
      type: 'Kreativna igračka',
      age: '3+',
      targetGroup: 'Svi',
      productionDate: '2025-01-25',
      price: 1600,
      reviews: ['Lako se koristi.', 'Odlična za putovanja.']
    },
    {
      id: 10,
      name: 'Puzzle mapa sveta',
      description: 'Edukativna slagalica sa državama i kontinentima.',
      type: 'Edukativna igračka',
      age: '7+',
      targetGroup: 'Svi',
      productionDate: '2024-10-08',
      price: 2800,
      reviews: ['Korisno za učenje.', 'Lepo urađena mapa.']
    }
  ];

  getToys(): Toy[] {
    return this.toys;
  }

  getToyById(id: number): Toy | undefined {
    return this.toys.find(toy => toy.id === id);
  }
}