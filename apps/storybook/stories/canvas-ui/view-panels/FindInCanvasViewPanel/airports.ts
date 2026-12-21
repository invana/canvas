/**
 * The board `ctp5` searches: nine airports and three countries. "dub" finds
 * Dublin, Dubrovnik and Dubai; `hideDubai` hides Dubai by hand, so it reads
 * "not on this board".
 */

import type { GraphData } from '@invana/graph';

export function airports({ hideDubai = false }: { hideDubai?: boolean } = {}): GraphData {
  return {
    nodes: [
      { id: 'DUB', type: 'airport', data: { name: 'Dublin Airport', code: 'DUB', city: 'Dublin' } },
      { id: 'DBV', type: 'airport', data: { name: 'Dubrovnik', code: 'DBV', city: 'Dubrovnik' } },
      { id: 'DXB', type: 'airport', data: { name: 'Dubai', code: 'DXB', city: 'Dubai' }, ...(hideDubai ? { hidden: true } : {}) },
      { id: 'LHR', type: 'airport', data: { name: 'Heathrow', code: 'LHR', city: 'London' } },
      { id: 'CDG', type: 'airport', data: { name: 'Charles de Gaulle', code: 'CDG', city: 'Paris' } },
      { id: 'ORK', type: 'airport', data: { name: 'Cork', code: 'ORK', city: 'Cork' } },
      { id: 'SNN', type: 'airport', data: { name: 'Shannon', code: 'SNN', city: 'Shannon' } },
      { id: 'MAN', type: 'airport', data: { name: 'Manchester', code: 'MAN', city: 'Manchester' } },
      { id: 'AMS', type: 'airport', data: { name: 'Schiphol', code: 'AMS', city: 'Amsterdam' } },
      { id: 'IE', type: 'country', data: { name: 'Ireland', iso: 'IE' } },
      { id: 'GB', type: 'country', data: { name: 'United Kingdom', iso: 'GB' } },
      { id: 'HR', type: 'country', data: { name: 'Croatia', iso: 'HR' } },
    ],
    edges: [
      { id: 'DUB-IE', source: 'DUB', target: 'IE', type: 'in' },
      { id: 'ORK-IE', source: 'ORK', target: 'IE', type: 'in' },
      { id: 'SNN-IE', source: 'SNN', target: 'IE', type: 'in' },
      { id: 'LHR-GB', source: 'LHR', target: 'GB', type: 'in' },
      { id: 'MAN-GB', source: 'MAN', target: 'GB', type: 'in' },
      { id: 'DBV-HR', source: 'DBV', target: 'HR', type: 'in' },
      { id: 'DUB-LHR', source: 'DUB', target: 'LHR', type: 'route' },
      { id: 'DUB-CDG', source: 'DUB', target: 'CDG', type: 'route' },
      { id: 'DUB-DXB', source: 'DUB', target: 'DXB', type: 'route' },
      { id: 'DUB-DBV', source: 'DUB', target: 'DBV', type: 'route' },
      { id: 'DUB-AMS', source: 'DUB', target: 'AMS', type: 'route' },
      { id: 'LHR-DXB', source: 'LHR', target: 'DXB', type: 'route' },
    ],
  };
}
