
import { ListType } from './types';

export const INITIAL_BOARD_DATA: ListType[] = [
  {
    id: 'list-1',
    title: 'To Do',
    cards: [
      { id: 'card-1', content: 'Design the new user interface' },
      { id: 'card-2', content: 'Develop the authentication flow' },
      { id: 'card-3', content: 'Set up the project repository' },
    ],
  },
  {
    id: 'list-2',
    title: 'In Progress',
    cards: [
      { id: 'card-4', content: 'Implement the landing page' },
    ],
  },
  {
    id: 'list-3',
    title: 'Done',
    cards: [
      { id: 'card-5', content: 'Choose the tech stack' },
      { id: 'card-6', content: 'Create initial project mockups' },
    ],
  },
];
