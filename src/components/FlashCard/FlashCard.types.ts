export interface Flashcard {
  question: string;
  answer: string;
}

export interface FlashcardDeckProps {
  flashcards?: Flashcard[];
  loading: boolean;
}