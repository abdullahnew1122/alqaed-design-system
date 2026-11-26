import { addons } from 'storybook/manager-api';
import { alqaedTheme } from './theme';

addons.setConfig({ theme: alqaedTheme, sidebar: { showRoots: true }, toolbar: { zoom: { hidden: false } } });
