export interface IEventTheme {
  title: string;
  items: IEvent[];
}

export interface IEvent {
  img: string;
  title: string;
  description: string;
  date: Date;
  category: string;
}
