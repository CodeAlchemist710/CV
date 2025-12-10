export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface Interest {
  icon: string;
  label: string;
  color: string;
}

export interface AboutData {
  name: string;
  title: string;
  bio: string[];
  image: string;
  stats: Stat[];
  interests: Interest[];
  cvUrl: string;
}
