import { describe, expect, it } from 'vitest';
import { equipment, getEquipmentById } from '../../src/data/equipment';

describe('catálogo', () => {
  it('tem 14 itens com ids únicos', () => {
    expect(equipment).toHaveLength(14);
    expect(new Set(equipment.map((item) => item.id)).size).toBe(14);
  });

  it('o andaime 1,00 x 1,50 usa a foto do 1,00 x 1,00', () => {
    expect(getEquipmentById('andaime-1x1-5')?.photoFile).toBe(
      '06_Andaime_Profissional_Aco_1,00x1,00_NR18.jpg',
    );
  });

  it('a escada de 6 metros tem o novo nome e id', () => {
    const ladder = getEquipmentById('escada-extensivel-6m');
    expect(ladder?.name).toBe('Escada extensível de 6 metros');
    expect(getEquipmentById('escada-degrau-d-vazada')).toBeUndefined();
  });

  it('o gerador entra em Energia e elétrica, só com as especificações informadas', () => {
    const generator = getEquipmentById('gerador-gasolina-9kva');
    expect(generator?.category).toBe('eletrica');
    expect(generator?.specs).toEqual(['Combustível: gasolina', 'Potência: 9 kVA']);
  });
});
