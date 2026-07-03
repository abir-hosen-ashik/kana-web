import { type RouteObject } from 'react-router-dom';
import { HomePage } from '@/pages/Home/HomePage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
];
