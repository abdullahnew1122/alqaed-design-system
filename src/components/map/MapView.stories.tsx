import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MapView, MapPin, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard } from './Map';
import { MerchantCard } from '../field-ops/Merchant';
import { BottomSheet } from '../overlays/Overlays';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Map & Tracking/Map View',
  component: MapView,
} satisfies Meta<typeof MapView>;
export default meta;
type Story = StoryObj;

const kinds = ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] as const;
export const SupervisorMap: Story = {
  name: 'Composition · supervisor team map',
  parameters: { layout: 'fullscreen' },
  render: function R() {
    const [sel, setSel] = useState<number | null>(2);
    const pins: { kind: (typeof kinds)[number]; x: number; y: number; name?: string }[] = [
      { kind: 'merchant-registered', x: 18, y: 22 }, { kind: 'merchant-pending', x: 62, y: 18 }, { kind: 'merchant-coded', x: 40, y: 44 },
      { kind: 'employee-marketing', x: 72, y: 40, name: sx('أحمد محمود') }, { kind: 'employee-sales', x: 25, y: 58, name: sx('منى سعيد') }, { kind: 'merchant-coded', x: 80, y: 62 },
    ];
    return (
      <Phone className="mx-auto">
        <div className="relative">
          <MapView height={760} className="rounded-none">
            {pins.map((p, i) => <MapPin key={i} kind={p.kind} name={p.name} isSelected={sel === i} onPress={() => setSel(i)} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${p.x}%`, top: `${p.y}%` }} />)}
            <MapPin kind="me" className="absolute" style={{ left: '50%', top: '52%' }} />
            <div className="absolute start-[58%] top-[74%]"><PinCluster count={12} size="sm" /></div>
            <div className="absolute inset-x-4 top-4 flex items-center justify-between"><RadiusFilter value={5} /></div>
            <MapControls className="absolute end-4 top-20" />
          </MapView>
          <div className="absolute inset-x-0 bottom-0">
            <BottomSheet inline title={sx('محل الأمانة للأعلاف')}><MerchantCard status={sel === 1 ? 'pending' : sel === 0 ? 'registered' : 'coded'} className="p-0" /></BottomSheet>
          </div>
        </div>
      </Phone>
    );
  },
};
