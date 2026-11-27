import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MapView, MapPin, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard } from './Map';
import { MerchantCard } from '../field-ops/Merchant';
import { BottomSheet } from '../overlays/Overlays';
import { Section, Stack, Row, Phone } from '../../stories/helpers';

const meta = {
  title: 'Al-Qaed/Map & Tracking/Map Controls',
  component: MapControls,
} satisfies Meta<typeof MapControls>;
export default meta;
type Story = StoryObj;

const kinds = ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] as const;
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
