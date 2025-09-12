import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  // {
  //   displayName: 'Dashboard',
  //   iconName: 'dashboard',
  //   route: '/admin/dashboard',
  //   roles : ['All']
  // },
  {
    displayName: 'Admins',
    iconName: 'dashboard',
    route: '/admins',
    roles : ['ALL']
  },
  {
    displayName: 'Calendar',
    iconName: 'calendar',
    route: '/calendar',
    roles : ['ALL'],
  },
  {
    displayName: 'Profile',
    iconName: 'user',
    route: '/account',
    roles : ['ALL'],
  },
];
