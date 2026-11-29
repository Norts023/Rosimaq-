import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { equipment, getEquipmentById } from '../../src/data/equipment';

describe('catálogo', () => {
  it('tem 16 itens com ids únicos', () => {
    expect(equipment).toHaveLength(16);
    expect(new Set(equipment.map((item) => item.id)).size).toBe(16);
  });

  it('todo item tem a foto cadastrada em src/assets/equipment', () => {
    const dir = join(process.cwd(), 'src/assets/equipment');
    const files = readdirSync(dir);
    for (const item of equipment) {
      expect(files, item.id).toContain(item.photoFile);
    }
  });

  it('o andaime 1,00 x 1,50 tem a própria foto', () => {
    expect(getEquipmentById('andaime-1x1-5')?.photoFile).toBe(
      '07_Andaime_Profissional_Aco_1,00x1,50_NR18.jpg',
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
