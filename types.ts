
export interface CardType {
  id: string;
  content: string;
}

export interface ListType {
  id: string;
  title: string;
  cards: CardType[];
}
