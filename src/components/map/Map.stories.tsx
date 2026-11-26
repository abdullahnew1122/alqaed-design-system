import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MapView, MapPin, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard } from './Map';
import { MerchantCard } from '../field-ops/Merchant';
import { BottomSheet } from '../overlays/Overlays';
import { Section, Stack, Row, Phone } from '../../stories/helpers';

const meta = {
  title: 'Al-Qaed/Map & Tracking/Map Pin',
  component: MapPin,
  subcomponents: { MapView, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard } as Record<string, React.ComponentType<any>>,
  parameters: { docs: { description: { component: 'Map semantics from Figma `map/*` tokens: registered merchants white, pending orange, coded black with a gold star; marketing staff gold, sales staff green; offline is grey, never red (Figma `10 · Map & Tracking`).' } } },
  args: { kind: 'merchant-coded', isSelected: false },
  argTypes: { kind: { control: 'select', options: ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] } },
} satisfies Meta<typeof MapPin>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const kinds = ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] as const;
export const AllPins: Story = {
  name: 'Pins (kind × selected)',
  render: () => (
    <div className="flex flex-col gap-6 rounded-xl bg-map-base p-6">
      <Row className="gap-6">{kinds.map((k) => <MapPin key={k} kind={k} name="أحمد محمود" />)}</Row>
      <Row className="gap-6">{kinds.map((k) => <MapPin key={k} kind={k} isSelected name="منى سعيد" />)}</Row>
      <Row className="gap-6"><PinCluster count={5} size="sm" /><PinCluster count={24} /><PinCluster count={128} size="lg" /></Row>
    </div>
  ),
};

export const Presence: Story = {
  render: () => <Stack className="gap-3"><PresenceDot status="online" showLabel /><PresenceDot status="idle" showLabel /><PresenceDot status="offline" showLabel lastSeen="10:30" /></Stack>,
};

export const Controls: Story = {
  name: 'Controls, legend & filters',
  render: function R() {
    const [r, setR] = useState(5);
    const [v, setV] = useState<'map' | 'list'>('map');
    return (
      <Stack className="gap-6">
        <Row className="items-start gap-6"><MapControls /><MapLegend /></Row>
        <RadiusFilter value={r} onChange={setR} />
        <MapListToggle view={v} onChange={setV} />
      </Stack>
    );
  },
};

export const Employees: Story = {
  name: 'Employee track card',
  render: () => <Phone><Stack className="gap-3"><EmployeeTrackCard presence="online" /><EmployeeTrackCard presence="offline" name="منى سعيد" role="مندوب مبيعات" visits={2} /></Stack></Phone>,
};

export const SupervisorMap: Story = {
  name: 'Composition · supervisor team map',
  parameters: { layout: 'fullscreen' },
  render: function R() {
    const [sel, setSel] = useState<number | null>(2);
    const pins: { kind: (typeof kinds)[number]; x: number; y: number; name?: string }[] = [
      { kind: 'merchant-registered', x: 18, y: 22 }, { kind: 'merchant-pending', x: 62, y: 18 }, { kind: 'merchant-coded', x: 40, y: 44 },
      { kind: 'employee-marketing', x: 72, y: 40, name: 'أحمد محمود' }, { kind: 'employee-sales', x: 25, y: 58, name: 'منى سعيد' }, { kind: 'merchant-coded', x: 80, y: 62 },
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
            <BottomSheet inline title="محل الأمانة للأعلاف"><MerchantCard status={sel === 1 ? 'pending' : sel === 0 ? 'registered' : 'coded'} className="p-0" /></BottomSheet>
          </div>
        </div>
      </Phone>
    );
  },
};
