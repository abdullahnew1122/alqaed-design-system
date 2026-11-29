import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ScanLine, Bell, Star, Plus, ArrowLeft, Trash2, Search, Settings } from 'lucide-react';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { FAB } from './FAB';
import { Link } from './Link';
import { Spinner } from './Spinner';
import { ToggleButton } from './ToggleButton';
import { Section, Row, Stack, Cell } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Actions/Button',
  component: Button,
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/g8YWL2owrkBFCxFNxszm7t/new-elqaed?node-id=13-7' },
    docs: { description: { component: 'Primary action. Figma `Button`: Variant (Primary/Secondary/Outline/Ghost/Destructive) × Size (sm 36 / md 48 / lg 56) × State (Default/Pressed/Disabled/Loading). Text on gold is always ink; one Primary per screen.' } },
  },
  args: { children: 'تأكيد', variant: 'primary', size: 'md', onPress: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    radius: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg', 'xl', 'full'] },
    startContent: { control: false }, endContent: { control: false },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    const btn = within(canvasElement).getByRole('button');
    await userEvent.click(btn);
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
};

const variants = ['primary', 'secondary', 'outline', 'ghost', 'destructive'] as const;

export const Variants: Story = {
  render: (args) => (
    <Row>{variants.map((v) => <Cell key={v} label={v}><Button {...args} variant={v} /></Cell>)}</Row>
  ),
};

export const Sizes: Story = {
  render: (args) => <Row className="items-end">{(['sm', 'md', 'lg'] as const).map((s) => <Cell key={s} label={s}><Button {...args} size={s} /></Cell>)}</Row>,
};

export const StateMatrix: Story = {
  name: 'States (variant × state)',
  render: (args) => (
    <div className="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] items-center gap-4">
      <span />{['Default', 'With icon', 'Loading', 'Disabled'].map((s) => <span key={s} className="font-num text-xs text-fg-secondary">{s}</span>)}
      {variants.map((v) => (
        <div key={v} className="contents">
          <span className="font-num text-xs text-fg-secondary">{v}</span>
          <Button {...args} variant={v} />
          <Button {...args} variant={v} startContent={<ScanLine className="size-5" />} />
          <Button {...args} variant={v} isLoading />
          <Button {...args} variant={v} isDisabled />
        </div>
      ))}
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <Row>
      <Button {...args} startContent={<ScanLine className="size-5" />}>{sx('امسح الكود')}</Button>
      <Button {...args} variant="secondary" endContent={<ArrowLeft className="size-5 ltr:rotate-180" />}>{sx('التالي')}</Button>
      <Button {...args} variant="destructive" startContent={<Trash2 className="size-5" />}>{sx('حذف')}</Button>
    </Row>
  ),
};

export const FullWidth: Story = { args: { fullWidth: true }, render: (args) => <div className="max-w-[358px]"><Button {...args} /></div> };

export const Loading: Story = {
  args: { isLoading: true },
  play: async ({ canvasElement, args }) => {
    const btn = within(canvasElement).getByRole('button');
    await userEvent.click(btn);
    await expect(args.onPress).not.toHaveBeenCalled();
  },
};

export const Disabled: Story = { args: { isDisabled: true } };

export const Translated: Story = {
  name: 'Bilingual (uses Figma copy)',
  render: function Render(args) {
    const t = useT();
    return <Row><Button {...args}>{t('action/confirm')}</Button><Button {...args} variant="secondary">{t('action/cancel')}</Button><Button {...args} variant="ghost">{t('action/view-all')}</Button></Row>;
  },
};

export const InContext: Story = {
  name: 'Composition · bottom action bar',
  render: (args) => (
    <div className="flex max-w-[390px] flex-col gap-3 rounded-xl bg-surface p-4 shadow-sheet">
      <p className="type-body-md">{sx('هل تريد اعتماد طلب التكويد؟')}</p>
      <div className="flex gap-3">
        <Button {...args} variant="secondary" className="flex-1">{sx('إلغاء')}</Button>
        <Button {...args} className="flex-[2]" startContent={<Search className="size-5" />}>{sx('اعتماد')}</Button>
      </div>
    </div>
  ),
};
