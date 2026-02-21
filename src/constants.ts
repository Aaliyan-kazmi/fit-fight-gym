import { Service, Trainer, ClassSchedule } from "./types"

export const SERVICES: Service[] = [
  {
    id: "boxing",
    title: "Boxing & Fight Fitness",
    description:
      "Master the sweet science with our professional boxing coaches. High-intensity drills and technique.",
    icon: "BoxingGlove",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "pt",
    title: "Personal Training",
    description:
      "One-on-one coaching tailored to your specific goals, whether it is weight loss, muscle gain, or performance.",
    icon: "User",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "strength",
    title: "Strength & Conditioning",
    description:
      "Build a powerful foundation with our comprehensive strength programs and modern equipment.",
    icon: "Dumbbell",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "functional",
    title: "Functional Training",
    description:
      "Improve your everyday movement and athletic performance with dynamic, full-body workouts.",
    icon: "Activity",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
  },
]

export const TRAINERS: Trainer[] = [
  {
    id: "1",
    name: "Coach Mike",
    specialty: "Head Boxing Coach",
    bio: "15+ years of professional boxing experience. Dedicated to pushing your limits.",
    image:
      "https://scontent.fkhi16-1.fna.fbcdn.net/v/t39.30808-6/482212661_1021953103285226_1674552149826836322_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_ohc=o-cj9mIxaI8Q7kNvwHZR_qy&_nc_oc=AdnpShyLhTRjXo6c6EIff2VyE8810xvD_UDWFFrmWU-_ay8cIaUP5ScJ7NTTYR4VMnU&_nc_zt=23&_nc_ht=scontent.fkhi16-1.fna&_nc_gid=h9KQc_hhktsMWyo9GcG6og&oh=00_AftX19D-8Ylgqm2cEvPb2Gt9BzpV6obVJmymT_nQaNQ2Cg&oe=699F6912",
  },
  {
    id: "2",
    name: "Sarah Strong",
    specialty: "Strength Specialist",
    bio: "Certified strength coach focused on functional movement and powerlifting.",
    image:
      "https://scontent.fkhi16-1.fna.fbcdn.net/v/t39.30808-6/481480410_1020991846714685_1383606255432180285_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_ohc=hT1L8qfQNQgQ7kNvwHVnSq7&_nc_oc=AdkLoYvqdCmr58dtjBayHPqa8Udn0awy3_vYEx0AIhVTEIdzfAI2wBNXI5kgxvkiC8o&_nc_zt=23&_nc_ht=scontent.fkhi16-1.fna&_nc_gid=fKnyXXevaEjPVCASVI2u0g&oh=00_AfuiXqNlcgtfQHcIvOAcO1qiTVLoTObaFu1myaTc0JaIeg&oe=699F5493",
  },
]

export const SCHEDULE: ClassSchedule[] = [
  {
    day: "Monday",
    classes: [
      { time: "06:00 AM", name: "Morning Boxing", trainer: "Coach Mike" },
      { time: "05:30 PM", name: "Fight Fitness", trainer: "Coach Mike" },
      { time: "07:00 PM", name: "Strength Lab", trainer: "Sarah Strong" },
    ],
  },
  {
    day: "Wednesday",
    classes: [
      { time: "06:00 AM", name: "Morning Boxing", trainer: "Coach Mike" },
      { time: "05:30 PM", name: "Fight Fitness", trainer: "Coach Mike" },
      { time: "07:00 PM", name: "Strength Lab", trainer: "Sarah Strong" },
    ],
  },
  {
    day: "Friday",
    classes: [
      { time: "06:00 AM", name: "Morning Boxing", trainer: "Coach Mike" },
      { time: "05:30 PM", name: "Fight Fitness", trainer: "Coach Mike" },
      { time: "07:00 PM", name: "Community Sparring", trainer: "Coach Mike" },
    ],
  },
]
