// ---- Onboarding: pet types --------------------------------------------

export type PetType = {
  id: string;
  label: string;
  emoji: string;
  ring: string; // tailwind bg for the emoji circle
  paw: string; // tailwind text colour for the paw label
};

export const petTypes: PetType[] = [
  { id: "dog", label: "Dog", emoji: "🐶", ring: "bg-forest-400/20", paw: "text-forest-600" },
  { id: "cat", label: "Cat", emoji: "🐱", ring: "bg-coral-400/20", paw: "text-coral-500" },
  { id: "bird", label: "Bird", emoji: "🦜", ring: "bg-sky-200/50", paw: "text-sky-600" },
  { id: "rabbit", label: "Rabbit", emoji: "🐰", ring: "bg-forest-400/15", paw: "text-forest-600" },
  { id: "small", label: "Small Pet", emoji: "🐹", ring: "bg-amber-500/20", paw: "text-amber-600" },
  { id: "reptile", label: "Reptile", emoji: "🐢", ring: "bg-forest-500/15", paw: "text-forest-500" },
];

// ---- Onboarding: dog-details select options ---------------------------

export const breeds = [
  "Golden Retriever",
  "Labrador Retriever",
  "German Shepherd",
  "Shiba Inu",
  "Poodle",
  "Beagle",
  "Bulldog",
  "Other",
];

export const sizes = [
  "Small (0 - 10 kg)",
  "Medium (10 - 20 kg)",
  "Large (20 - 40 kg)",
  "Giant (40 kg +)",
];

export const coatTypes = ["Short", "Medium", "Long", "Curly", "Hairless"];

export const coatColors = [
  { label: "Golden", swatch: "#C98A2B" },
  { label: "Black", swatch: "#2B2B2B" },
  { label: "White", swatch: "#EFE9DC" },
  { label: "Brown", swatch: "#7A4A28" },
  { label: "Grey", swatch: "#9AA0A6" },
];

// ---- Welcome: feature strip -------------------------------------------

export type Feature = { id: string; label: string; icon: string; tint: string };

export const features: Feature[] = [
  { id: "health", label: "Health\n& Care", icon: "heart-pulse", tint: "text-coral-500" },
  { id: "vets", label: "Find Vets", icon: "stethoscope", tint: "text-forest-500" },
  { id: "grooming", label: "Grooming", icon: "scissors", tint: "text-amber-500" },
  { id: "community", label: "Pet\nCommunity", icon: "users", tint: "text-sky-500" },
  { id: "shop", label: "Shop", icon: "shopping-bag", tint: "text-violet-500" },
  { id: "insurance", label: "Insurance", icon: "shield-check", tint: "text-teal-500" },
];

// ---- Home: stories ----------------------------------------------------

export type Story = {
  id: string;
  name: string;
  emoji: string;
  bg: string; // gradient behind the pet avatar
  online?: boolean;
};

export const stories: Story[] = [
  { id: "rocky", name: "Rocky", emoji: "🐶", bg: "from-amber-200 to-amber-100" },
  { id: "luna", name: "Luna", emoji: "🐕", bg: "from-orange-200 to-stone-200", online: true },
  { id: "milo", name: "Milo", emoji: "🐱", bg: "from-stone-200 to-amber-100", online: true },
  { id: "buddy", name: "Buddy", emoji: "🦊", bg: "from-amber-200 to-orange-100", online: true },
  { id: "coco", name: "Coco", emoji: "🐩", bg: "from-orange-200 to-amber-100", online: true },
  { id: "pip", name: "Pip", emoji: "🦜", bg: "from-lime-200 to-emerald-100", online: true },
];

// ---- Home: feed posts -------------------------------------------------

export type Post = {
  id: string;
  name: string;
  emoji: string;
  avatarBg: string;
  breed: string;
  location: string;
  time: string;
  caption: string;
  photoCount: number;
  photoBg: string; // gradient standing in for the post photo
  photoEmoji: string;
  scene: string; // short label for the placeholder photo
};

export const posts: Post[] = [
  {
    id: "rocky",
    name: "Rocky",
    emoji: "🐶",
    avatarBg: "from-amber-200 to-amber-100",
    breed: "Golden Retriever",
    location: "Chicago, USA",
    time: "2h ago",
    caption: "Beach day is the best day! 🐾🌊☀️",
    photoCount: 4,
    photoBg: "from-orange-300 via-amber-200 to-sky-200",
    photoEmoji: "🏖️",
    scene: "Golden hour at the shore",
  },
  {
    id: "luna",
    name: "Luna",
    emoji: "🐕",
    avatarBg: "from-orange-200 to-stone-200",
    breed: "Shiba Inu",
    location: "Toronto, Canada",
    time: "5h ago",
    caption: "Met a new friend today! Making memories 🐶💕",
    photoCount: 3,
    photoBg: "from-pink-200 via-rose-100 to-emerald-100",
    photoEmoji: "🌸",
    scene: "Cherry blossom park",
  },
  {
    id: "milo",
    name: "Milo",
    emoji: "🐱",
    avatarBg: "from-stone-200 to-amber-100",
    breed: "Maine Coon",
    location: "Austin, USA",
    time: "1d ago",
    caption: "Sunday naps hit different 😴💤",
    photoCount: 2,
    photoBg: "from-stone-300 via-amber-100 to-stone-100",
    photoEmoji: "😴",
    scene: "Cozy afternoon nap",
  },
];
