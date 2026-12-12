export type ServiceCategoryItem = {
  slug: string
  name: string
  shortDesc: string
  featuredDesc: string
  tags: string[]
  bentoClass: string
  accentBg: string
  cardTint: string
  image: string
  iconName:
    | "zap"
    | "graduation"
    | "droplets"
    | "wind"
    | "fridge"
    | "wifi"
    | "hammer"
    | "paintbrush"
}

export const SERVICE_CATEGORIES: ServiceCategoryItem[] = [
  {
    slug: "electrician",
    name: "Electrician",
    shortDesc: "Fans, switches, wiring & inverter",
    featuredDesc:
      "Fans, lights, switchboards, circuit breakers, and home wiring checked and repaired by NID-verified electricians.",
    tags: ["Fans", "Wiring", "Inverter"],
    bentoClass: "md:col-span-2 md:row-span-2",
    accentBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    cardTint: "from-amber-500/[0.06] via-transparent to-orange-500/[0.04]",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85",
    iconName: "zap",
  },
  {
    slug: "home-tutor",
    name: "Home Tutor",
    shortDesc: "Math, science, English & exams",
    featuredDesc:
      "Focused home and online tutoring for school, college, and exam prep with subject-specialized educators.",
    tags: ["Math", "Science", "English"],
    bentoClass: "md:col-span-2",
    accentBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    cardTint: "from-emerald-500/[0.06] via-transparent to-teal-500/[0.04]",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    iconName: "graduation",
  },
  {
    slug: "plumber",
    name: "Plumber",
    shortDesc: "Leaks, taps, basins & motors",
    featuredDesc: "Pipe leaks, sink fittings, and water motor fixes.",
    tags: ["Leaks", "Taps"],
    bentoClass: "md:col-span-1",
    accentBg: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    cardTint: "from-sky-500/[0.05] via-transparent to-transparent",
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=85",
    iconName: "droplets",
  },
  {
    slug: "ac-repair",
    name: "AC Repair",
    shortDesc: "Service, gas refill & cooling",
    featuredDesc: "AC servicing, cooling checks, and installation.",
    tags: ["Servicing", "Cooling"],
    bentoClass: "md:col-span-1",
    accentBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
    cardTint: "from-cyan-500/[0.05] via-transparent to-transparent",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85",
    iconName: "wind",
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    shortDesc: "Fridge, oven & washer care",
    featuredDesc:
      "Fridge, microwave oven, and washing machine repairs with reliable diagnostics.",
    tags: ["Fridge", "Oven", "Washer"],
    bentoClass: "md:col-span-2",
    accentBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    cardTint: "from-violet-500/[0.06] via-transparent to-purple-500/[0.04]",
    image:
      "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=85",
    iconName: "fridge",
  },
  {
    slug: "wifi-it-support",
    name: "WiFi & IT Support",
    shortDesc: "Routers, network & PC help",
    featuredDesc: "Router setup, home WiFi fixes, and PC troubleshooting.",
    tags: ["Router", "PC Help"],
    bentoClass: "md:col-span-1",
    accentBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    cardTint: "from-indigo-500/[0.05] via-transparent to-transparent",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
    iconName: "wifi",
  },
  {
    slug: "carpenter",
    name: "Carpenter",
    shortDesc: "Doors, locks & furniture fix",
    featuredDesc: "Door hinges, locks, and wooden furniture repairs.",
    tags: ["Doors", "Furniture"],
    bentoClass: "md:col-span-1",
    accentBg: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
    cardTint: "from-orange-500/[0.05] via-transparent to-transparent",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85",
    iconName: "hammer",
  },
  {
    slug: "painter",
    name: "Painter",
    shortDesc: "Walls, damp patch & touch-ups",
    featuredDesc:
      "Room touch-ups, damp wall treatment, and clean interior coats for homes and offices.",
    tags: ["Damp Fix", "Walls", "Touch-Up"],
    bentoClass: "md:col-span-2",
    accentBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    cardTint: "from-rose-500/[0.06] via-transparent to-pink-500/[0.04]",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=85",
    iconName: "paintbrush",
  },
]
