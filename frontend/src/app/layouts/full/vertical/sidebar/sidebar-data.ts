import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  //============= admin ==================
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/admin/dashboard',
    roles : ['ADMIN']
  },
  {
    displayName: 'Admins',
    iconName: 'user-cog',
    route: '/admin/admins',
    roles : ['ADMIN']
  },
  {
    displayName: 'Recruteurs',
    iconName: 'user-hexagon',
    route: '/admin/recruteurs',
    roles : ['ADMIN']
  },
  {
    displayName: 'Users',
    iconName: 'users',
    route: '/admin/users',
    roles : ['ADMIN']
  },
  {
    displayName: 'Disabled users',
    iconName: 'user-off',
    route: '/admin/users/disabled',
    roles : ['ADMIN']
  },
  {
    displayName: 'Entretiens',
    iconName: 'messages',
    route: '/admin/entretiens',
    roles : ['ADMIN'],
  },
  {
    displayName: 'Applications',
    iconName: 'box',
    route: '/admin/applications',
    roles : ['ADMIN'],
  },
  {
    displayName: 'Offers',
    iconName: 'file',
    route: '/admin/offers',
    roles : ['ADMIN'],
  },
  // ======== recruteur ========
  {
    displayName: 'Dashboard',
    iconName: 'Home',
    route: '/recruteur/dashboard',
    roles : ['RECRUTEUR',]
  },
  {
    displayName: 'Offers',
    iconName: 'file',
    route: '/recruteur/offres',
    roles : ['RECRUTEUR',]
  },
  {
    displayName: 'Applications',
    iconName: 'box',
    route: '/recruteur/applications',
    roles : ['RECRUTEUR',]
  },
  {
    displayName: 'Projects',
    iconName: 'flag',
    route: '/projects',
    roles : ['Admin'],
  },
  {
    displayName: 'Entretiens',
    iconName: 'messages',
    route: '/recruteur/entretiens',
    roles : ['RECRUTEUR'],
  },
  //======= user tabs ========
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/user/dashboard',
    roles : ['USER']
  },
  {
    displayName: 'My Curriculums',
    iconName: 'flag',
    route: '/user/curriculum',
    roles : ['USER'],
  },
  {
    displayName: 'Offers',
    iconName: 'file',
    route: '/user/offres',
    roles : ['USER',]
  },
  {
    displayName: 'My applications',
    iconName: 'box',
    route: '/user/applications',
    roles : ['USER',]
  },
  {
    displayName: 'Entretiens',
    iconName: 'messages',
    route: '/user/entretiens',
    roles : ['USER'],
  },
  {
    displayName: 'Reclamations',
    iconName: 'alert-square-rounded',
    route: '/reclamations',
    roles : ['ALL'],
  },
  {
    displayName: 'Chat',
    iconName: 'message',
    route: '/chat',
    roles : ['ALL'],
  },
  
]