export interface MenuItem {
  label: string;
  icon?: string;
  route: string;
  roles?: string[]; // opcional (para JWT/roles)
}

export const MENU_ROUTES: MenuItem[] = [
  {
    label: 'Category',
    icon: '',
    route: '/manage/category',
  },
  {
    label: 'Brand',
    icon: '',
    route: '/manage/brand'
  },
  {
    label: 'Device',
    icon: '',
    route: '/manage/device'
  }
];