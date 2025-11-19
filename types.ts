
export enum TemperamentType {
  A = 'TYPE_A',
  B = 'TYPE_B',
  C = 'TYPE_C',
  D = 'TYPE_D',
}

export interface QuestionOption {
  text: string;
  type: TemperamentType;
}

export interface Question {
  question: string;
  options: [QuestionOption, QuestionOption];
}

export interface Result {
  name: string;
  keywords: string;
  description: string;
  cultureHashtags: string[];
  recommendation: {
    title: string;
    text: string;
  };
}

export type Scores = {
  [key in TemperamentType]: number;
};