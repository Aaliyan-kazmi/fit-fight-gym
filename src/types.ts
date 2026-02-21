export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  socials?: {
    facebook?: string;
    instagram?: string;
  };
}

export interface ClassSchedule {
  day: string;
  classes: {
    time: string;
    name: string;
    trainer: string;
  }[];
}
