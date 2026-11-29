import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MapView, MapPin, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard } from './Map';
import { MerchantCard } from '../field-ops/Merchant';
import { BottomSheet } from '../overlays/Overlays';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Map & Tracking/Map Pin',
  component: MapPin,
  parameters: { docs: { description: { component: 'Map semantics from Figma `map/*` tokens: registered merchants white, pending orange, coded black with a gold star; marketing staff gold, sales staff green; offline is grey, never red (Figma `10 · Map & Tracking`).' } } },
  args: { kind: 'merchant-coded', isSelected: false },
  argTypes: { kind: { control: 'select', options: ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] } },
} satisfies Meta<typeof MapPin>;
export default meta;
type Story = StoryObj<typeof meta>;

const kinds = ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] as const;
export const Playground: Story = {};

export const AllPins: Story = {
  name: 'Pins (kind × selected)',
  render: () => (
    <div className="flex flex-col gap-6 rounded-xl bg-map-base p-6">
      <Row className="gap-6">{kinds.map((k) => <MapPin key={k} kind={k} name={sx('أحمد محمود')} />)}</Row>
      <Row className="gap-6">{kinds.map((k) => <MapPin key={k} kind={k} isSelected name={sx('منى سعيد')} />)}</Row>
      <Row className="gap-6"><PinCluster count={5} size="sm" /><PinCluster count={24} /><PinCluster count={128} size="lg" /></Row>
    </div>
  ),
};

export const Presence: Story = {
  render: () => <Stack className="gap-3"><PresenceDot status="online" showLabel /><PresenceDot status="idle" showLabel /><PresenceDot status="offline" showLabel lastSeen="10:30" /></Stack>,
};
