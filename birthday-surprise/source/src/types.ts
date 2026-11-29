export interface Photo { src: string; caption: string; note?: string; focus?: string }
export interface Song { title: string; artist: string; file: string; cover?: string; caption: string }
export interface QuizQuestion { question: string; options: string[]; answer: number | "any" }

export interface BirthdayConfig {
  her: { name: string; nickname: string };
  me: { name: string };
  intro: { envelopeText: string; button: string };
  birthday: {
    date: string; heading: string; subheading: string; message: string;
    wishMessage: string; candles: number; button: string;
  };
  journey: { photosToOpen: number; gamesToFinish: number; reasonsToDiscover: number; allowEarlyUnlock: boolean };
  photos: Photo[];
  games: {
    heartCatch: { seconds: number; lowScore: string; midScore: string; highScore: string; highScoreFrom: number; midScoreFrom: number };
    memory: { victory: string };
    quiz: {
      questions: QuizQuestion[]; rightReactions: string[]; wrongReactions: string[];
      perfectResult: string; goodResult: string; lowResult: string;
    };
    scratch: { title: string; message: string; small: string };
  };
  reasons: string[];
  songs: Song[];
  letter: { greeting: string; paragraphs: string[]; closing: string; signature: string; typingSpeed: number; keptMessage: string };
  finalSurprise: { title: string; paragraphs: string[]; photo: Photo };
}

declare global {
  interface Window { BIRTHDAY_CONFIG?: BirthdayConfig }
}
