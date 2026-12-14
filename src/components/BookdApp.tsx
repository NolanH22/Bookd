import { authApi } from "../lib/auth";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import venueProfileImage from "../assets/corner-room-venue.jpg";

type IconName =
  | "arrow"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "heart"
  | "home"
  | "instagram"
  | "map"
  | "message"
  | "more"
  | "music"
  | "search"
  | "spark"
  | "ticket"
  | "user";

function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    calendar: <><path d="M6 3v3M18 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    heart: <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /></>,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    music: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    spark: <path d="m12 2 1.6 5.1L19 9l-5.4 1.9L12 16l-1.6-5.1L5 9l5.4-1.9L12 2Z" />,
    ticket: <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7Z" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      fill={filled ? "currentColor" : "none"}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  );
}

const venues = [
  {
    id: 1,
    name: "The Corner Room",
    type: "Bar & listening room",
    location: "Logan Square",
    distance: "0.8 mi",
    date: "Fri, Apr 18",
    time: "8:00 PM",
    genres: ["Indie", "Folk", "Acoustic"],
    pay: "$250 + tips",
    capacity: 75,
    image: venueProfileImage,
  },
  {
    id: 2,
    name: "Juniper & Stone",
    type: "Cocktail bar",
    location: "Germantown",
    distance: "2.8 mi",
    date: "Sat, Mar 22",
    time: "7:30 PM",
    genres: ["Jazz", "Soul", "R&B"],
    pay: "$300 guarantee",
    capacity: 85,
    image: "https://images.unsplash.com/photo-1565035010268-a3816f98589a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
  },
  {
    id: 3,
    name: "The Garden Stage",
    type: "Outdoor venue",
    location: "Five Points",
    distance: "3.4 mi",
    date: "Sun, Mar 30",
    time: "5:00 PM",
    genres: ["Alt-rock", "Indie", "Pop"],
    pay: "$400 guarantee",
    capacity: 240,
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
  },
];

const performers = [
  {
    id: 1,
    name: "Maya Ellis",
    category: "Musicians",
    discipline: "Singer-songwriter",
    location: "East Nashville",
    lookingFor: "A cellist for a live session",
    tags: ["Indie folk", "Songwriting"],
    image: "https://images.unsplash.com/photo-1596791665656-c328a4bf3a14?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 2,
    name: "Theo Brooks",
    category: "Comedians",
    discipline: "Stand-up comedian",
    location: "Germantown",
    lookingFor: "Comics for a monthly showcase",
    tags: ["Stand-up", "Show producer"],
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 3,
    name: "Jordan Reed",
    category: "Poets",
    discipline: "Poet & storyteller",
    location: "Wedgewood-Houston",
    lookingFor: "Open mic and spoken word nights",
    tags: ["Poetry", "Spoken word"],
    image: "https://images.unsplash.com/flagged/photo-1564401398070-9a0ec00bd38a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 4,
    name: "Nia Rivers",
    category: "Multidisciplinary",
    discipline: "Multi-disciplinary artist",
    location: "Five Points",
    lookingFor: "Musicians for an art pop-up",
    tags: ["Visual art", "Live events"],
    image: "https://images.unsplash.com/photo-1642692018315-3e8f09e80a61?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 5,
    name: "Elena Cruz",
    category: "Dancers",
    discipline: "Contemporary dancer",
    location: "Pilsen",
    lookingFor: "Musicians for an improvised movement set",
    tags: ["Movement", "Collaboration"],
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 6,
    name: "Malik Thompson",
    category: "Musicians",
    discipline: "Jazz drummer",
    location: "Bronzeville",
    lookingFor: "A trio for neighborhood residencies",
    tags: ["Jazz", "Session player"],
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 7,
    name: "Priya Shah",
    category: "Comedians",
    discipline: "Comedian & writer",
    location: "Logan Square",
    lookingFor: "A co-host for a new variety hour",
    tags: ["Stand-up", "Comedy writing"],
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 8,
    name: "Cam Williams",
    category: "Storytellers",
    discipline: "Storyteller & filmmaker",
    location: "Hyde Park",
    lookingFor: "Poets for a live short film score",
    tags: ["Storytelling", "Film"],
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
];

const bookedGigs = [
  {
    id: 1,
    venue: "Sleeping Village",
    event: "Wednesday Night Sessions",
    neighborhood: "Avondale",
    date: "MAR 19",
    day: "Wednesday",
    time: "7:30 PM call · 9:00 PM set",
    pay: "$300 guarantee",
    status: "Confirmed",
    image: "https://images.unsplash.com/photo-1504704911898-68304a7d2807?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
  },
  {
    id: 2,
    venue: "The Hideout",
    event: "Songs in the Round",
    neighborhood: "Near North Side",
    date: "MAR 28",
    day: "Friday",
    time: "6:00 PM call · 8:00 PM set",
    pay: "$250 + door split",
    status: "Confirmed",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
  },
  {
    id: 3,
    venue: "Schubas Tavern",
    event: "Local Voices Showcase",
    neighborhood: "Lakeview",
    date: "APR 05",
    day: "Saturday",
    time: "5:30 PM call · 7:00 PM set",
    pay: "$400 guarantee",
    status: "Needs details",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
  },
];

const applications = [
  { venue: "Color Club", role: "Opening set · Indie / Folk", sent: "Sent 2 days ago", status: "Under review" },
  { venue: "The Whistler", role: "Tuesday artist feature", sent: "Sent Mar 8", status: "Viewed" },
  { venue: "Constellation", role: "New music series", sent: "Sent Mar 4", status: "Under review" },
];

const artistConversations = [
  {
    id: "maya",
    name: "Maya Ellis",
    role: "Singer-songwriter",
    preview: "I’d love to join the lineup. What time...",
    time: "10:42 AM",
    unread: 2,
    image: "https://images.unsplash.com/photo-1596791665656-c328a4bf3a14?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "theo",
    name: "Theo Brooks",
    role: "Comedian · Show producer",
    preview: "Perfect, I’ll send over the run of show.",
    time: "Yesterday",
    unread: 0,
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "jordan",
    name: "Jordan Reed",
    role: "Poet & storyteller",
    preview: "That open mic sounds like a great fit.",
    time: "Mon",
    unread: 0,
    image: "https://images.unsplash.com/flagged/photo-1564401398070-9a0ec00bd38a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "nia",
    name: "Nia Rivers",
    role: "Multi-disciplinary artist",
    preview: "Could we pull in a dancer for that set?",
    time: "Mar 7",
    unread: 0,
    image: "https://images.unsplash.com/photo-1642692018315-3e8f09e80a61?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
];

const businessConversations = [
  {
    id: "corner-room",
    name: "The Corner Room",
    role: "Bar & listening room · Logan Square",
    preview: "Thanks for checking out our upcoming openings.",
    time: "Now",
    unread: 0,
    image: venueProfileImage,
  },
  {
    id: "sleeping-village",
    name: "Sleeping Village",
    role: "Venue · Avondale",
    preview: "Your arrival time and soundcheck are confirmed.",
    time: "9:18 AM",
    unread: 1,
    image: "https://images.unsplash.com/photo-1504704911898-68304a7d2807?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "hideout",
    name: "The Hideout",
    role: "Venue · Near North Side",
    preview: "We’ve added you to the Songs in the Round bill.",
    time: "Yesterday",
    unread: 0,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "color-club",
    name: "Color Club",
    role: "Venue · Irving Park",
    preview: "Thanks for applying. We’ll be in touch soon.",
    time: "Mar 9",
    unread: 0,
    image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "lula-cafe",
    name: "Lula Cafe",
    role: "Restaurant · Logan Square",
    preview: "Are you available for our spring patio series?",
    time: "Mar 4",
    unread: 0,
    image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
];

const networkPosts = [
  {
    id: 1,
    kind: "signup",
    name: "Maya Ellis",
    role: "Singer-songwriter",
    time: "18 min ago",
    image: "https://images.unsplash.com/photo-1596791665656-c328a4bf3a14?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
    venue: "The Whistler",
    date: "Friday, March 21",
    detail: "Tuesday Artist Feature · Logan Square",
    cheers: 8,
    comments: 2,
  },
  {
    id: 2,
    kind: "update",
    name: "Jordan Reed",
    role: "Poet & storyteller",
    time: "1 hr ago",
    image: "https://images.unsplash.com/flagged/photo-1564401398070-9a0ec00bd38a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
    text: "Putting the finishing touches on a new piece about the Red Line at midnight. Looking for a cellist who wants to build something sparse and cinematic with me.",
    postImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    cheers: 14,
    comments: 5,
  },
  {
    id: 3,
    kind: "signup",
    name: "Theo Brooks",
    role: "Comedian · Show producer",
    time: "3 hrs ago",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
    venue: "The Lincoln Lodge",
    date: "Thursday, March 27",
    detail: "Chicago Comedy Showcase · Logan Square",
    cheers: 11,
    comments: 3,
  },
  {
    id: 4,
    kind: "update",
    name: "Nia Rivers",
    role: "Multi-disciplinary artist",
    time: "Yesterday",
    image: "https://images.unsplash.com/photo-1642692018315-3e8f09e80a61?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
    text: "The first rehearsal for our Pilsen pop-up is in the books. Grateful for everyone who showed up ready to experiment.",
    postImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    cheers: 23,
    comments: 7,
  },
  {
    id: 5,
    kind: "signup",
    name: "Malik Thompson",
    role: "Jazz drummer",
    time: "Yesterday",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
    venue: "Hungry Brain",
    date: "Sunday, April 6",
    detail: "Sunday Improvised Music Series · Roscoe Village",
    cheers: 17,
    comments: 4,
  },
];

const pastAnnouncements = [
  {
    id: 1,
    title: "Sunday Songwriters Circle",
    eventDate: "March 9, 2025",
    posted: "Posted February 18",
    status: "Completed",
    description: "An intimate round featuring four local songwriters sharing original work and the stories behind each song.",
    tags: ["Indie", "Folk", "Acoustic"],
    responses: 18,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 2,
    title: "Friday Night Jazz Trio",
    eventDate: "February 21, 2025",
    posted: "Posted January 29",
    status: "Filled",
    description: "A two-set evening for a jazz trio that could keep the room warm, conversational, and moving after dinner.",
    tags: ["Jazz", "Instrumental", "Trio"],
    responses: 12,
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
  {
    id: 3,
    title: "Winter Open Mic Host",
    eventDate: "January 16, 2025",
    posted: "Posted December 12",
    status: "Closed",
    description: "We looked for a welcoming host to guide a mixed open mic of music, poetry, comedy, and storytelling.",
    tags: ["Open mic", "Hosting", "Multi-disciplinary"],
    responses: 24,
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600",
  },
];

const venueArtistConversations = [
  {
    id: "maya-interest",
    name: "Maya Ellis",
    discipline: "Singer-songwriter",
    event: "Friday Night Sessions",
    eventDate: "Apr 18",
    preview: "A 60-minute set works perfectly for me.",
    time: "12 min",
    unread: 2,
    image: "https://images.unsplash.com/photo-1596791665656-c328a4bf3a14?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "malik-interest",
    name: "Malik Thompson",
    discipline: "Jazz drummer",
    event: "Sunday Jazz Social",
    eventDate: "Apr 27",
    preview: "We can bring the trio’s full backline.",
    time: "Yesterday",
    unread: 0,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
  {
    id: "jordan-interest",
    name: "Jordan Reed",
    discipline: "Poet & storyteller",
    event: "Spring Open Mic",
    eventDate: "May 8",
    preview: "Happy to host and keep the transitions tight.",
    time: "Mon",
    unread: 0,
    image: "https://images.unsplash.com/flagged/photo-1564401398070-9a0ec00bd38a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=300",
  },
];

const initialVenueDrafts = [
  {
    id: 1,
    title: "Spring Patio Songwriters",
    date: "2025-05-16",
    startTime: "7:30 PM",
    endTime: "10:00 PM",
    compensation: "$300 + tips",
    description: "A relaxed spring evening featuring three local songwriters on the patio. We’re still confirming the exact set format and rain plan.",
    genres: ["Indie", "Folk", "Acoustic"],
    lastEdited: "Today at 10:24 AM",
  },
  {
    id: 2,
    title: "Neighborhood Art & Sound Night",
    date: "2025-06-07",
    startTime: "6:00 PM",
    endTime: "9:00 PM",
    compensation: "$200 artist stipend",
    description: "A small visual art showcase paired with live ambient and experimental music from Chicago artists.",
    genres: ["Art showcase", "Other"],
    lastEdited: "Yesterday at 4:12 PM",
  },
];

function Pill({ children, active = false, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button className={`pill ${active ? "pill-active" : ""}`} onClick={onClick} type="button">
      {children}
    </button>
  );
}

export default function App({ allowWorkspacePreview = false }: { allowWorkspacePreview?: boolean }) {
  const [page, setPage] = useState<"signup" | "verify" | "venue" | "venue-public" | "discover" | "gigs" | "messages" | "network" | "community" | "profile">(() => {
    const user = authApi.currentUser();
    if (!user) return "signup";
    if (user.verificationStatus !== "verified") return "verify";
    return user.accountType === "venue" ? "venue" : "discover";
  });
  const [signupRole, setSignupRole] = useState<"individual" | "venue">(() => authApi.currentUser()?.accountType ?? "individual");
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const passkeySupported = typeof window !== "undefined" && "PublicKeyCredential" in window;
  const [gigTab, setGigTab] = useState<"upcoming" | "applications" | "past">("upcoming");
  const [communityCategory, setCommunityCategory] = useState("All creatives");
  const [instagramLinked, setInstagramLinked] = useState(false);
  const [networkFilter, setNetworkFilter] = useState<"all" | "shows" | "updates">("all");
  const [cheeredPosts, setCheeredPosts] = useState<number[]>([]);
  const [eventTitle, setEventTitle] = useState("Friday Night Sessions");
  const [eventDate, setEventDate] = useState("2025-04-18");
  const [eventTime, setEventTime] = useState("8:00 PM");
  const [eventEndTime, setEventEndTime] = useState("10:00 PM");
  const [eventCompensation, setEventCompensation] = useState("$250 + tips");
  const [eventDescription, setEventDescription] = useState("An intimate Friday night set for our neighborhood crowd. We’re looking for an artist who can create a warm, relaxed atmosphere and bring a few friends along.");
  const [venueGenres, setVenueGenres] = useState(["Indie", "Folk"]);
  const [venueOtherGenre, setVenueOtherGenre] = useState("");
  const [venueView, setVenueView] = useState<"event" | "drafts" | "profile" | "announcements" | "messages">("event");
  const [venueAbout, setVenueAbout] = useState("The Corner Room began as a neighborhood tavern in 1987 and slowly grew into one of Logan Square’s favorite rooms for intimate live performances. We’re a warm, unpretentious space where artists can try something new and audiences come ready to listen. Expect amber lights, close tables, an easygoing bar crowd, and a stage that makes every set feel personal.");
  const [venueInstagram, setVenueInstagram] = useState("@thecornerroomchi");
  const [venueWebsite, setVenueWebsite] = useState("thecornerroom.com");
  const [selectedVenueConversation, setSelectedVenueConversation] = useState("maya-interest");
  const [venueMessageDraft, setVenueMessageDraft] = useState("");
  const [savedVenueDrafts, setSavedVenueDrafts] = useState(initialVenueDrafts);
  const [editingDraftId, setEditingDraftId] = useState<number | null>(null);
  const [messageTab, setMessageTab] = useState<"artists" | "businesses">("artists");
  const [selectedConversation, setSelectedConversation] = useState("maya");
  const [messageQuery, setMessageQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState<number[]>([2]);
  const [genre, setGenre] = useState("All genres");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Nashville, TN");
  const [notice, setNotice] = useState("");
  const [connected, setConnected] = useState<number[]>([]);

  const filteredVenues = useMemo(() => {
    const search = query.toLowerCase();
    return venues.filter((venue) => {
      const matchesSearch = !search || `${venue.name} ${venue.location} ${venue.genres.join(" ")}`.toLowerCase().includes(search);
      const matchesGenre = genre === "All genres" || venue.genres.includes(genre);
      return matchesSearch && matchesGenre;
    });
  }, [genre, query]);

  const toggleSaved = (id: number) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };


  const navigate = (nextPage: "signup" | "verify" | "venue" | "venue-public" | "discover" | "gigs" | "messages" | "network" | "community" | "profile") => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openMessages = (tab: "artists" | "businesses", conversation?: string) => {
    setMessageTab(tab);
    setSelectedConversation(conversation || (tab === "artists" ? "maya" : "sleeping-village"));
    navigate("messages");
  };

  const startSignup = (role: "individual" | "venue") => {
    setSignupRole(role);
    navigate("signup");
  };

  const previewWorkspace = (role: "individual" | "venue") => {
    setSignupRole(role);
    setAuthError("");
    navigate(role === "venue" ? "venue" : "discover");
  };

  const conversations = messageTab === "artists" ? artistConversations : businessConversations;
  const visibleConversations = conversations.filter((conversation) =>
    `${conversation.name} ${conversation.role}`.toLowerCase().includes(messageQuery.toLowerCase()),
  );
  const activeConversation = conversations.find((conversation) => conversation.id === selectedConversation) || conversations[0];
  const communityPerformers = communityCategory === "All creatives"
    ? performers
    : performers.filter((performer) => performer.category === communityCategory);
  const visibleNetworkPosts = networkPosts.filter((post) =>
    networkFilter === "all" || (networkFilter === "shows" ? post.kind === "signup" : post.kind === "update"),
  );
  const activeVenueConversation = venueArtistConversations.find((conversation) => conversation.id === selectedVenueConversation) || venueArtistConversations[0];

  const saveCurrentVenueDraft = () => {
    const draft = {
      id: editingDraftId || Date.now(),
      title: eventTitle || "Untitled event",
      date: eventDate,
      startTime: eventTime,
      endTime: eventEndTime,
      compensation: eventCompensation,
      description: eventDescription,
      genres: venueGenres,
      lastEdited: "Just now",
    };
    setSavedVenueDrafts((current) => editingDraftId
      ? current.map((item) => item.id === editingDraftId ? draft : item)
      : [draft, ...current]);
    setEditingDraftId(draft.id);
    showNotice("Event saved to Saved Drafts.");
  };

  const editVenueDraft = (draft: (typeof initialVenueDrafts)[number]) => {
    setEventTitle(draft.title);
    setEventDate(draft.date);
    setEventTime(draft.startTime);
    setEventEndTime(draft.endTime);
    setEventCompensation(draft.compensation);
    setEventDescription(draft.description);
    setVenueGenres(draft.genres);
    setEditingDraftId(draft.id);
    setVenueView("event");
    showNotice(`${draft.title} is ready to edit.`);
  };

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    const form = new FormData(event.currentTarget);
    const result = await authApi.signup({
      accountType: signupRole,
      firstName: form.get("firstName"),
      lastName: form.get("lastName"),
      businessName: form.get("businessName"),
      email: form.get("email"),
      password: form.get("password"),
      discipline: form.get("discipline"),
      businessType: form.get("businessType"),
      ein: form.get("ein"),
    });
    setAuthBusy(false);
    if (!result.ok) {
      setAuthError(result.error || "We could not create your account.");
      return;
    }
    setPage("verify");
    window.scrollTo({ top: 0 });
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    const form = new FormData(event.currentTarget);
    const result = await authApi.login(form.get("email"), form.get("password"));
    setAuthBusy(false);
    if (!result.ok) {
      setAuthError(result.error || "We could not sign you in.");
      return;
    }
    const accountType = result.user.accountType === "venue" ? "venue" : "individual";
    setSignupRole(accountType);
    if (result.user.verificationStatus === "verified") {
      navigate(accountType === "venue" ? "venue" : "discover");
    } else {
      navigate("verify");
    }
  };

  const handlePasskeyVerification = async () => {
    setAuthBusy(true);
    setAuthError("");
    const result = await authApi.verifyPasskey();
    setAuthBusy(false);
    if (!result.ok) {
      setAuthError(result.error || "Verification was not completed.");
      return;
    }
    showNotice("Identity verified. Welcome to Bookd.");
    navigate(result.accountType === "venue" ? "venue" : "discover");
  };

  const handleLogout = async () => {
    setAuthBusy(true);
    await authApi.logout();
    setAuthBusy(false);
    setAuthMode("login");
    setAuthError("");
    navigate("signup");
  };

  return (
    <div className="app-shell">
      {notice && <div className="toast">{notice}</div>}

      {page !== "signup" && page !== "verify" && page !== "venue" && <header className="topbar">
        <button className="brand" onClick={() => navigate("discover")} type="button">
          <span className="brand-mark"><Icon name="music" size={18} /></span>
          <span>Bookd</span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button className={`nav-link ${page === "discover" ? "active" : ""}`} onClick={() => navigate("discover")} type="button">Discover</button>
          <button className={`nav-link ${page === "gigs" ? "active" : ""}`} onClick={() => navigate("gigs")} type="button">My gigs</button>
          <button className={`nav-link ${page === "messages" ? "active" : ""}`} onClick={() => openMessages(messageTab)} type="button">Messages <span className="nav-dot">3</span></button>
          <button className={`nav-link ${page === "network" ? "active" : ""}`} onClick={() => navigate("network")} type="button">Network</button>
        </nav>
        <div className="top-actions selected-top-actions">
          <button className="venue-cta" onClick={() => startSignup("venue")} type="button">List your venue</button>
          <button className={`avatar ${page === "profile" ? "active" : ""}`} aria-label="Open profile" onClick={() => navigate("profile")} type="button">AM</button>
        </div>
      </header>}

      {page === "signup" ? (
        <main className="signup-page">
          <section className="signup-story">
            <div className="signup-brand">
              <span className="brand-mark"><Icon name="music" size={18} /></span>
              <span>Bookd</span>
            </div>
            <div className="signup-story-copy">
              <div className="eyebrow"><Icon name="spark" size={15} /> THE LIVE PERFORMER NETWORK</div>
              <h1>Make something<br /><em>live.</em></h1>
              <p>Find the people, stages, and opportunities that keep your local creative scene moving.</p>
              <div className="signup-proof">
                <span className="network-avatar-stack">
                  {performers.slice(0, 4).map((performer) => <img key={performer.id} src={performer.image} alt="" />)}
                </span>
                <span><strong>Join the local scene</strong><small>Artists and venues, all in one place</small></span>
              </div>
            </div>
            <div className="signup-photo">
              <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200" alt="Musicians performing together in an intimate Chicago venue" />
            </div>
          </section>

          <section className="signup-panel">
            <div className="signup-login">
              {authMode === "signup" ? "Already have an account? " : "New to Bookd? "}
              <button onClick={() => { setAuthMode(authMode === "signup" ? "login" : "signup"); setAuthError(""); }} type="button">
                {authMode === "signup" ? "Sign in" : "Create an account"}
              </button>
            </div>
            <div className="signup-form-wrap">
              {allowWorkspacePreview && (
                <div className="workspace-preview-tools">
                  <div>
                    <span>DEV PREVIEW</span>
                    <strong>Skip account setup while designing</strong>
                    <small>These shortcuts are available only in the development preview.</small>
                  </div>
                  <div>
                    <button onClick={() => previewWorkspace("individual")} type="button">
                      <Icon name="user" size={15} /> Individual workspace
                    </button>
                    <button onClick={() => previewWorkspace("venue")} type="button">
                      <Icon name="home" size={15} /> Venue workspace
                    </button>
                  </div>
                </div>
              )}
              {authMode === "login" ? (
                <>
                  <span className="signup-step">WELCOME BACK</span>
                  <h2>Sign in to Bookd</h2>
                  <p>Use the email and password connected to your verified account.</p>
                  <form className="signup-form login-form" onSubmit={handleLogin}>
                    <label><span>Email address</span><input name="email" placeholder="you@example.com" required type="email" /></label>
                    <label><span>Password</span><input name="password" minLength={8} placeholder="Your password" required type="password" /></label>
                    {authError && <div className="auth-error">{authError}</div>}
                    <button className="signup-submit" disabled={authBusy} type="submit">
                      {authBusy ? "Signing in..." : "Sign in"} <Icon name="arrow" size={18} />
                    </button>
                  </form>
                </>
              ) : (<>
              <span className="signup-step">STEP 1 OF 2</span>
              <h2>How will you use Bookd?</h2>
              <p>Choose the account that best fits what you do. You can update this later.</p>

              <div className="role-cards" role="radiogroup" aria-label="Account type">
                <button
                  aria-checked={signupRole === "individual"}
                  className={signupRole === "individual" ? "active" : ""}
                  onClick={() => setSignupRole("individual")}
                  role="radio"
                  type="button"
                >
                  <span className="role-icon"><Icon name="user" /></span>
                  <span><strong>Individual creative</strong><small>For performers, artists, and collaborators</small></span>
                  <i><Icon name="check" size={14} /></i>
                </button>
                <button
                  aria-checked={signupRole === "venue"}
                  className={signupRole === "venue" ? "active" : ""}
                  onClick={() => setSignupRole("venue")}
                  role="radio"
                  type="button"
                >
                  <span className="role-icon"><Icon name="home" /></span>
                  <span><strong>Venue or business</strong><small>For bars, clubs, cafés, and event spaces</small></span>
                  <i><Icon name="check" size={14} /></i>
                </button>
              </div>

              <form
                className="signup-form"
                onSubmit={handleSignup}
              >
                <div className="signup-field-row">
                  <label>
                    <span>{signupRole === "individual" ? "First name" : "Your name"}</span>
                    <input name="firstName" placeholder={signupRole === "individual" ? "Alex" : "Jamie Lee"} required />
                  </label>
                  <label>
                    <span>{signupRole === "individual" ? "Last name" : "Business name"}</span>
                    <input name={signupRole === "individual" ? "lastName" : "businessName"} placeholder={signupRole === "individual" ? "Morgan" : "The Corner Room"} required />
                  </label>
                </div>
                <label>
                  <span>{signupRole === "individual" ? "Email address" : "Business email address"}</span>
                  <input name="email" placeholder={signupRole === "individual" ? "alex@example.com" : "bookings@yourvenue.com"} required type="email" />
                  {signupRole === "venue" && <small className="field-help">Use an email on your company domain. Gmail, Yahoo, and other personal domains aren’t accepted.</small>}
                </label>
                <label>
                  <span>Password</span>
                  <input name="password" minLength={8} placeholder="At least 8 characters" required type="password" />
                </label>
                {signupRole === "individual" ? (
                  <label>
                    <span>Primary creative discipline</span>
                    <select defaultValue="" name="discipline" required>
                      <option disabled value="">Choose your discipline</option>
                      <option>Musician</option>
                      <option>Comedian</option>
                      <option>Poet or storyteller</option>
                      <option>Dancer</option>
                      <option>Multi-disciplinary artist</option>
                    </select>
                  </label>
                ) : (
                  <>
                    <label>
                      <span>Business type</span>
                      <select defaultValue="" name="businessType" required>
                        <option disabled value="">Choose your business type</option>
                        <option>Bar or club</option>
                        <option>Café or restaurant</option>
                        <option>Dedicated music venue</option>
                        <option>Gallery or arts space</option>
                        <option>Event producer</option>
                      </select>
                    </label>
                    <label>
                      <span>Employer Identification Number (EIN)</span>
                      <input inputMode="numeric" name="ein" pattern="[0-9]{2}-?[0-9]{7}" placeholder="12-3456789" required />
                      <small className="field-help">Used once to verify the business. Bookd only retains the last four digits.</small>
                    </label>
                  </>
                )}
                {authError && <div className="auth-error">{authError}</div>}
                <button className="signup-submit" disabled={authBusy} type="submit">
                  {authBusy ? "Creating account..." : `Continue to verification`} <Icon name="arrow" size={18} />
                </button>
              </form>

              <p className="signup-terms">By creating an account, you agree to Bookd’s Terms of Service and Privacy Policy.</p>
              </>)}
            </div>
          </section>
        </main>
      ) : page === "verify" ? (
        <main className="verification-page">
          <section className="verification-story">
            <div className="signup-brand"><span className="brand-mark"><Icon name="music" size={18} /></span><span>Bookd</span></div>
            <div>
              <div className="eyebrow"><Icon name="check" size={15} /> FINAL VERIFICATION</div>
              <h1>One quick step.<br /><em>Then you’re in.</em></h1>
              <p>Bookd uses a passkey to keep artists and venues trustworthy without collecting or storing your biometric data.</p>
              <ul>
                <li><Icon name="check" size={15} /><span><strong>Apple</strong>Face ID, Touch ID, or device passcode</span></li>
                <li><Icon name="check" size={15} /><span><strong>Android</strong>Fingerprint, face unlock, or screen lock</span></li>
                <li><Icon name="check" size={15} /><span><strong>Private by design</strong>Your biometric data stays on your device</span></li>
              </ul>
            </div>
          </section>
          <section className="verification-panel">
            <div className="verification-card">
              <span className="verification-icon"><Icon name={signupRole === "venue" ? "home" : "user"} size={26} /></span>
              <span className="signup-step">STEP 2 OF 2</span>
              <h2>Verify your {signupRole === "venue" ? "venue" : "identity"}</h2>
              <p>Use this device’s passkey prompt. It works with modern Safari and Chrome on iPhone, iPad, Mac, and Android.</p>
              {signupRole === "venue" && (
                <div className="business-verification-summary">
                  <span><Icon name="check" size={14} /><span><strong>Business email domain</strong>Confirmed during account creation</span></span>
                  <span><Icon name="check" size={14} /><span><strong>Tax ID (EIN)</strong>Format confirmed; only the last four digits retained</span></span>
                </div>
              )}
              <div className="passkey-visual"><span><Icon name="user" size={29} /></span><i /><span><Icon name="check" size={29} /></span></div>
              {!passkeySupported && <div className="auth-error">Passkeys aren’t available in this browser. Open Bookd in current Safari or Chrome on your Apple or Android device.</div>}
              {authError && <div className="auth-error">{authError}</div>}
              <button className="passkey-button" disabled={authBusy || !passkeySupported} onClick={handlePasskeyVerification} type="button">
                <Icon name="spark" size={18} /> {authBusy ? "Waiting for your device..." : "Verify with passkey"} <Icon name="arrow" size={17} />
              </button>
              <small>Bookd never receives your fingerprint or face scan. Your device confirms the match and returns a secure credential.</small>
              {allowWorkspacePreview && (
                <div className="verification-preview-tools">
                  <span>Developing locally?</span>
                  <button onClick={() => previewWorkspace("individual")} type="button">Preview individual</button>
                  <button onClick={() => previewWorkspace("venue")} type="button">Preview venue</button>
                </div>
              )}
            </div>
          </section>
        </main>
      ) : page === "venue" ? (
        <main className="venue-workspace">
          <header className="venue-header">
            <button className="signup-brand" onClick={() => navigate("venue")} type="button">
              <span className="brand-mark"><Icon name="music" size={18} /></span>
              <span>Bookd</span>
            </button>
            <span className="venue-workspace-label">VENUE WORKSPACE</span>
            <div>
              <button onClick={() => showNotice("Help center opened.")} type="button">Help</button>
              <button className="venue-account" onClick={() => setVenueView("profile")} type="button"><span>CR</span><strong>The Corner Room</strong><Icon name="chevron" size={15} /></button>
            </div>
          </header>

          <div className="venue-workspace-layout">
            <aside className="venue-sidebar">
              <nav aria-label="Venue workspace">
                <button className={venueView === "profile" ? "active" : ""} onClick={() => setVenueView("profile")} type="button"><Icon name="home" size={18} /> Venue profile</button>
                <button className={venueView === "event" ? "active" : ""} onClick={() => setVenueView("event")} type="button"><Icon name="calendar" size={18} /> Create event</button>
                <button className={venueView === "drafts" ? "active venue-drafts-nav" : "venue-drafts-nav"} onClick={() => setVenueView("drafts")} type="button"><Icon name="clock" size={18} /> Saved drafts <span>{savedVenueDrafts.length}</span></button>
                <button className={venueView === "announcements" ? "active" : ""} onClick={() => setVenueView("announcements")} type="button"><Icon name="ticket" size={18} /> Announcements <span>3</span></button>
                <button className={venueView === "messages" ? "active" : ""} onClick={() => setVenueView("messages")} type="button"><Icon name="message" size={18} /> Messages <span>2</span></button>
              </nav>
              <div className="venue-setup">
                <span><Icon name="spark" size={16} /></span>
                <strong>Finish your venue profile</strong>
                <p>Add your capacity and stage details to get better artist matches.</p>
                <button onClick={() => setVenueView("profile")} type="button">Complete profile</button>
              </div>
            </aside>

            {venueView === "event" ? <section className="event-builder">
              <div className="event-builder-heading">
                <div>
                  <span className="section-kicker">NEW ANNOUNCEMENT</span>
                  <h1>Create an event</h1>
                  <p>Share the details artists need to decide if your stage is the right fit.</p>
                </div>
                <div>
                  <button onClick={saveCurrentVenueDraft} type="button">Save draft</button>
                  <button onClick={() => {
                    if (editingDraftId) setSavedVenueDrafts((current) => current.filter((draft) => draft.id !== editingDraftId));
                    setEditingDraftId(null);
                    showNotice(`${eventTitle || "Your event"} was published.`);
                  }} type="button">Publish event <Icon name="arrow" size={17} /></button>
                </div>
              </div>

              <div className="event-builder-grid">
                <form className="event-details-form" onSubmit={(event) => event.preventDefault()}>
                  <section className="event-form-card">
                    <div className="event-card-heading"><span>1</span><div><h2>Event basics</h2><p>Start with the key details for your announcement.</p></div></div>
                    <label>
                      <span>Event title</span>
                      <input onChange={(event) => setEventTitle(event.target.value)} placeholder="Give your event a name" value={eventTitle} />
                    </label>
                    <div className="event-field-row event-time-row">
                      <label><span>Date</span><input onChange={(event) => setEventDate(event.target.value)} type="date" value={eventDate} /></label>
                      <label><span>Start time</span><input onChange={(event) => setEventTime(event.target.value)} value={eventTime} /></label>
                      <label><span>End time</span><input onChange={(event) => setEventEndTime(event.target.value)} value={eventEndTime} /></label>
                    </div>
                    <label>
                      <span>Event type</span>
                      <select defaultValue="Live music">
                        <option>Live music</option>
                        <option>Comedy night</option>
                        <option>Poetry or storytelling</option>
                        <option>Dance performance</option>
                        <option>Multi-disciplinary showcase</option>
                      </select>
                    </label>
                  </section>

                  <section className="event-form-card">
                    <div className="event-card-heading"><span>2</span><div><h2>Who you’re looking for</h2><p>Help the right local creatives find your opening.</p></div></div>
                    <fieldset>
                      <legend>Genres or styles</legend>
                      <div className="venue-genre-options">
                        {["Indie", "Folk", "Jazz", "Soul", "Comedy", "Poetry", "Art showcase", "Rock music", "Jam session", "Other"].map((genre) => {
                          const selected = venueGenres.includes(genre);
                          return (
                            <button
                              className={selected ? "active" : ""}
                              key={genre}
                              onClick={() => setVenueGenres((current) => selected ? current.filter((item) => item !== genre) : [...current, genre])}
                              type="button"
                            >
                              {selected && <Icon name="check" size={13} />}{genre}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                    {venueGenres.includes("Other") && (
                      <label className="other-genre-field">
                        <span>Specify another genre or event style</span>
                        <input
                          onChange={(event) => setVenueOtherGenre(event.target.value)}
                          placeholder="For example: Experimental theater"
                          required
                          value={venueOtherGenre}
                        />
                      </label>
                    )}
                    <div className="event-field-row">
                      <label><span>Set length</span><select defaultValue="60 minutes"><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option><option>90 minutes</option></select></label>
                      <label><span>Compensation</span><input onChange={(event) => setEventCompensation(event.target.value)} value={eventCompensation} /></label>
                    </div>
                  </section>

                  <section className="event-form-card">
                    <div className="event-card-heading"><span>3</span><div><h2>Announcement details</h2><p>Set expectations and tell artists what makes the night special.</p></div></div>
                    <label>
                      <span>Description</span>
                      <textarea maxLength={400} onChange={(event) => setEventDescription(event.target.value)} rows={5} value={eventDescription} />
                      <small>{eventDescription.length}/400 characters</small>
                    </label>
                    <button className="event-photo-upload" onClick={() => showNotice("Choose an event photo.")} type="button">
                      <Icon name="spark" size={18} /><span><strong>Add an event photo</strong><small>Use a photo of your stage or room</small></span><span>Choose file</span>
                    </button>
                  </section>
                </form>

                <aside className="event-preview-column">
                  <div className="preview-label"><span>LIVE PREVIEW</span><small>Artists will see this</small></div>
                  <article className="event-preview-card">
                    <div className="event-preview-image">
                      <img src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900" alt="The Corner Room interior" />
                      <span><Icon name="map" size={13} /> Logan Square</span>
                    </div>
                    <div className="event-preview-body">
                      <span className="venue-type">BAR & LISTENING ROOM</span>
                      <h2>{eventTitle || "Untitled event"}</h2>
                      <p className="event-preview-venue">The Corner Room · 75 capacity</p>
                      <div className="genre-list">
                        {venueGenres.length
                          ? venueGenres.map((genre) => (
                            <span key={genre}>{genre === "Other" && venueOtherGenre.trim() ? venueOtherGenre : genre}</span>
                          ))
                          : <span>Open format</span>}
                      </div>
                      <div className="event-preview-details">
                        <div><Icon name="calendar" size={17} /><span><small>DATE & TIME</small><strong>{eventDate ? new Date(`${eventDate}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Date TBD"} · {eventTime}–{eventEndTime}</strong></span></div>
                        <div><Icon name="ticket" size={17} /><span><small>COMPENSATION</small><strong>{eventCompensation || "Not specified"}</strong></span></div>
                      </div>
                      <p className="event-preview-copy">{eventDescription || "Add a description to tell artists about this opportunity."}</p>
                      <button type="button">I’m interested <Icon name="arrow" size={17} /></button>
                    </div>
                  </article>
                  <div className="preview-tip"><Icon name="spark" size={16} /><p><strong>Tip for better matches</strong>Add a clear photo and specific compensation to receive more qualified interest.</p></div>
                </aside>
              </div>
            </section> : venueView === "profile" ? (
              <section className="venue-profile-editor">
                <div className="venue-profile-heading">
                  <div>
                    <span className="section-kicker">YOUR PUBLIC PRESENCE</span>
                    <h1>Venue profile</h1>
                    <p>Tell artists what makes your room special and help them picture themselves on your stage.</p>
                  </div>
                  <div>
                    <button onClick={() => navigate("venue-public")} type="button">Preview public profile</button>
                    <button onClick={() => showNotice("Venue profile changes saved.")} type="button">Save changes <Icon name="check" size={16} /></button>
                  </div>
                </div>

                <div className="venue-profile-cover">
                  <img src={venueProfileImage} alt="Warm interior and stage at The Corner Room" />
                  <div className="venue-profile-identity">
                    <span className="venue-profile-logo">CR</span>
                    <div><span>BAR & LISTENING ROOM</span><h2>The Corner Room</h2><p><Icon name="map" size={14} /> Logan Square, Chicago</p></div>
                  </div>
                  <button onClick={() => showNotice("Choose a new venue cover photo.")} type="button">Change cover</button>
                </div>

                <div className="venue-profile-grid">
                  <div className="venue-profile-main">
                    <section className="venue-editor-card">
                      <div className="venue-editor-heading">
                        <div><span className="section-kicker">ABOUT</span><h2>History & vibe</h2><p>Give artists a feel for your story, your crowd, and the kind of nights you create.</p></div>
                        <span className="section-complete"><Icon name="check" size={13} /> Complete</span>
                      </div>
                      <label className="venue-about-field">
                        <span>About The Corner Room</span>
                        <textarea maxLength={800} onChange={(event) => setVenueAbout(event.target.value)} rows={7} value={venueAbout} />
                        <small>{venueAbout.length}/800</small>
                      </label>
                      <fieldset className="venue-vibe-field">
                        <legend>Describe your vibe</legend>
                        <div>
                          {["Intimate", "Warm", "Neighborhood spot", "Artist-friendly", "Listening room", "Late night"].map((vibe, index) => (
                            <button className={index < 4 ? "active" : ""} key={vibe} onClick={() => showNotice(`${vibe} ${index < 4 ? "removed from" : "added to"} your venue vibe.`)} type="button">
                              {index < 4 && <Icon name="check" size={12} />}{vibe}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    </section>

                    <section className="venue-editor-card">
                      <div className="venue-editor-heading">
                        <div><span className="section-kicker">MEDIA</span><h2>Photos & videos</h2><p>Show artists the room, stage, crowd, and what a night here feels like.</p></div>
                        <button onClick={() => showNotice("Choose photos or videos to upload.")} type="button">+ Add media</button>
                      </div>
                      <div className="venue-media-grid">
                        <button className="venue-media-large" onClick={() => showNotice("Venue interior photo opened.")} type="button">
                          <img src={venueProfileImage} alt="The Corner Room interior" />
                          <span>Interior & stage</span>
                        </button>
                        <button onClick={() => showNotice("Live performance video opened.")} type="button">
                          <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=700" alt="Band performing at The Corner Room" />
                          <span className="venue-video-badge"><Icon name="arrow" size={14} /> VIDEO</span>
                          <span>Friday night live</span>
                        </button>
                        <button onClick={() => showNotice("Bar photo opened.")} type="button">
                          <img src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=700" alt="The Corner Room bar" />
                          <span>Our bar</span>
                        </button>
                        <button onClick={() => showNotice("Crowd video opened.")} type="button">
                          <img src="https://images.unsplash.com/photo-1504704911898-68304a7d2807?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=700" alt="Audience during a small live show" />
                          <span className="venue-video-badge"><Icon name="arrow" size={14} /> VIDEO</span>
                          <span>A night in the room</span>
                        </button>
                      </div>
                      <p className="venue-media-help">Drag to reorder · The first image is your profile cover</p>
                    </section>

                    <section className="venue-editor-card">
                      <div className="venue-editor-heading">
                        <div><span className="section-kicker">ONLINE</span><h2>Social media & links</h2><p>Help artists learn more about your venue and follow what’s happening.</p></div>
                      </div>
                      <div className="venue-social-fields">
                        <label><span><Icon name="instagram" size={17} /> Instagram</span><input onChange={(event) => setVenueInstagram(event.target.value)} placeholder="@yourvenue" value={venueInstagram} /></label>
                        <label><span><Icon name="music" size={17} /> TikTok</span><input placeholder="@yourvenue" /></label>
                        <label><span><Icon name="arrow" size={17} /> Website</span><input onChange={(event) => setVenueWebsite(event.target.value)} placeholder="yourvenue.com" value={venueWebsite} /></label>
                        <label><span><Icon name="ticket" size={17} /> Ticketing page</span><input placeholder="Link to your events or ticket page" /></label>
                      </div>
                    </section>
                  </div>

                  <aside className="venue-profile-aside">
                    <section className="venue-profile-progress">
                      <div><span>PROFILE COMPLETION</span><strong>88%</strong></div>
                      <span className="completion-track"><i /></span>
                      <h3>You’re almost ready</h3>
                      <p>Add a short stage video and your accessibility details to complete your profile.</p>
                    </section>
                    <section className="venue-editor-card venue-facts">
                      <div className="venue-editor-heading"><div><span className="section-kicker">VENUE DETAILS</span><h2>At a glance</h2></div><button onClick={() => showNotice("Venue details editor opened.")} type="button">Edit</button></div>
                      <dl>
                        <div><dt><Icon name="user" size={16} /> Capacity</dt><dd>75 guests</dd></div>
                        <div><dt><Icon name="music" size={16} /> Stage</dt><dd>12 × 8 ft</dd></div>
                        <div><dt><Icon name="clock" size={16} /> Shows</dt><dd>Thu–Sun</dd></div>
                        <div><dt><Icon name="map" size={16} /> Neighborhood</dt><dd>Logan Square</dd></div>
                      </dl>
                    </section>
                    <section className="venue-editor-card venue-public-links">
                      <span className="section-kicker">CONNECTED LINKS</span>
                      <button onClick={() => showNotice(`${venueInstagram || "Instagram"} opened.`)} type="button"><Icon name="instagram" size={18} /><span><strong>Instagram</strong><small>{venueInstagram || "Not connected"}</small></span><Icon name="arrow" size={15} /></button>
                      <button onClick={() => showNotice(`${venueWebsite || "Website"} opened.`)} type="button"><Icon name="arrow" size={18} /><span><strong>Website</strong><small>{venueWebsite || "Not connected"}</small></span><Icon name="arrow" size={15} /></button>
                    </section>
                  </aside>
                </div>
              </section>
            ) : venueView === "announcements" ? (
              <section className="venue-announcements">
                <div className="venue-announcements-heading">
                  <div>
                    <span className="section-kicker">ANNOUNCEMENT HISTORY</span>
                    <h1>Past announcements</h1>
                    <p>A simple record of the opportunities you’ve shared with Chicago’s creative community.</p>
                  </div>
                  <button onClick={() => setVenueView("event")} type="button">Create new announcement <Icon name="arrow" size={17} /></button>
                </div>

                <div className="announcement-feed">
                  {pastAnnouncements.map((announcement) => (
                    <article key={announcement.id}>
                      <img src={announcement.image} alt="" />
                      <div className="announcement-feed-content">
                        <div className="announcement-feed-meta">
                          <span className={`announcement-status ${announcement.status.toLowerCase()}`}><Icon name="check" size={12} /> {announcement.status}</span>
                          <span>{announcement.posted}</span>
                        </div>
                        <h2>{announcement.title}</h2>
                        <p>{announcement.description}</p>
                        <div className="announcement-tags">{announcement.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        <div className="announcement-feed-footer">
                          <span><Icon name="calendar" size={15} /> Held on {announcement.eventDate}</span>
                          <span><Icon name="user" size={15} /> {announcement.responses} artist responses</span>
                        </div>
                      </div>
                      <div className="announcement-feed-actions">
                        <button aria-label={`More options for ${announcement.title}`} type="button"><Icon name="more" /></button>
                        <button onClick={() => showNotice(`${announcement.title} announcement opened.`)} type="button">View announcement <Icon name="arrow" size={15} /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : venueView === "messages" ? (
              <section className="venue-booking-messages">
                <div className="venue-messages-heading">
                  <div>
                    <span className="section-kicker">BOOKING CONVERSATIONS</span>
                    <h1>Messages</h1>
                    <p>Work out event details with verified artists who have expressed interest.</p>
                  </div>
                </div>

                <div className="venue-message-rule">
                  <span><Icon name="check" size={16} /></span>
                  <p><strong>Protected booking conversations</strong>Only verified artists who have stated interest in one of your events can message your venue.</p>
                </div>

                <div className="venue-message-workspace">
                  <aside className="venue-message-inbox">
                    <div className="venue-inbox-title"><strong>Interested artists</strong><span>{venueArtistConversations.length}</span></div>
                    <div className="venue-message-list">
                      {venueArtistConversations.map((conversation) => (
                        <button
                          className={selectedVenueConversation === conversation.id ? "active" : ""}
                          key={conversation.id}
                          onClick={() => setSelectedVenueConversation(conversation.id)}
                          type="button"
                        >
                          <span className="verified-artist-avatar"><img src={conversation.image} alt="" /><i><Icon name="check" size={9} /></i></span>
                          <span className="venue-conversation-copy">
                            <span><strong>{conversation.name}</strong><small>{conversation.time}</small></span>
                            <em><Icon name="check" size={10} /> Verified {conversation.discipline}</em>
                            <p>{conversation.preview}</p>
                            <span className="interest-event"><Icon name="calendar" size={11} /> {conversation.event} · {conversation.eventDate}</span>
                          </span>
                          {conversation.unread > 0 && <b>{conversation.unread}</b>}
                        </button>
                      ))}
                    </div>
                  </aside>

                  <div className="venue-message-thread">
                    <header>
                      <div>
                        <span className="verified-artist-avatar large"><img src={activeVenueConversation.image} alt="" /><i><Icon name="check" size={9} /></i></span>
                        <span><strong>{activeVenueConversation.name}</strong><small><Icon name="check" size={10} /> Verified {activeVenueConversation.discipline}</small></span>
                      </div>
                      <button aria-label="Conversation options" type="button"><Icon name="more" /></button>
                    </header>

                    <div className="venue-interest-context">
                      <span><Icon name="ticket" size={18} /></span>
                      <div><small>EXPRESSED INTEREST IN</small><strong>{activeVenueConversation.event}</strong><p>{activeVenueConversation.eventDate} · 8:00–10:00 PM · $250 + tips</p></div>
                      <button onClick={() => setVenueView("event")} type="button">Event details <Icon name="arrow" size={14} /></button>
                    </div>

                    <div className="venue-thread-body">
                      <span className="thread-date">TODAY</span>
                      <div className="message-bubble received">
                        <p>Hi! I’m interested in performing at {activeVenueConversation.event}. The room and audience sound like a great fit for my set.</p>
                        <span>10:14 AM</span>
                      </div>
                      <div className="message-bubble sent">
                        <p>Thanks, {activeVenueConversation.name.split(" ")[0]}. We’d love to learn a little more. Are you available for the full 8:00–10:00 PM window?</p>
                        <span>10:22 AM · Read</span>
                      </div>
                      <div className="message-bubble received">
                        <p>{activeVenueConversation.preview} I can arrive by 6:30 PM for load-in and a quick soundcheck.</p>
                        <span>10:31 AM</span>
                      </div>
                      <div className="venue-detail-checklist">
                        <span><Icon name="check" size={14} /> Availability discussed</span>
                        <span><Icon name="check" size={14} /> Set length confirmed</span>
                        <span><Icon name="clock" size={14} /> Equipment details pending</span>
                      </div>
                    </div>

                    <form
                      className="venue-message-composer"
                      onSubmit={(event) => {
                        event.preventDefault();
                        if (!venueMessageDraft.trim()) return;
                        showNotice(`Message sent to ${activeVenueConversation.name}.`);
                        setVenueMessageDraft("");
                      }}
                    >
                      <button aria-label="Add attachment" onClick={() => showNotice("Choose a booking document to attach.")} type="button">+</button>
                      <input
                        aria-label={`Message ${activeVenueConversation.name}`}
                        onChange={(event) => setVenueMessageDraft(event.target.value)}
                        placeholder="Discuss call time, equipment, compensation..."
                        value={venueMessageDraft}
                      />
                      <button aria-label="Send message" disabled={!venueMessageDraft.trim()} type="submit"><Icon name="arrow" size={17} /></button>
                    </form>
                  </div>
                </div>
              </section>
            ) : (
              <section className="venue-drafts-page">
                <div className="venue-drafts-heading">
                  <div>
                    <span className="section-kicker">WORK IN PROGRESS</span>
                    <h1>Saved drafts</h1>
                    <p>Pick up where you left off whenever you’re ready to finish an announcement.</p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingDraftId(null);
                      setEventTitle("");
                      setEventDescription("");
                      setVenueGenres([]);
                      setVenueView("event");
                    }}
                    type="button"
                  >
                    + Start a new draft
                  </button>
                </div>

                <div className="drafts-save-note"><Icon name="clock" size={16} /><span><strong>Need more time?</strong>Save from the event builder and every detail will be waiting here when you return.</span></div>

                {savedVenueDrafts.length ? (
                  <div className="venue-draft-list">
                    {savedVenueDrafts.map((draft) => (
                      <article key={draft.id}>
                        <div className="draft-date-block">
                          <span>{draft.date ? new Date(`${draft.date}T12:00:00`).toLocaleDateString("en-US", { month: "short" }).toUpperCase() : "TBD"}</span>
                          <strong>{draft.date ? new Date(`${draft.date}T12:00:00`).getDate() : "—"}</strong>
                        </div>
                        <div className="draft-content">
                          <div className="draft-meta"><span>DRAFT</span><small>Last edited {draft.lastEdited}</small></div>
                          <h2>{draft.title}</h2>
                          <p>{draft.description || "No description added yet."}</p>
                          <div className="draft-detail-row">
                            <span><Icon name="clock" size={14} /> {draft.startTime}–{draft.endTime}</span>
                            <span><Icon name="ticket" size={14} /> {draft.compensation}</span>
                          </div>
                          <div className="announcement-tags">{draft.genres.map((genre) => <span key={genre}>{genre}</span>)}</div>
                        </div>
                        <div className="draft-actions">
                          <button aria-label={`Delete ${draft.title}`} onClick={() => {
                            setSavedVenueDrafts((current) => current.filter((item) => item.id !== draft.id));
                            showNotice(`${draft.title} was deleted.`);
                          }} type="button">Delete</button>
                          <button onClick={() => editVenueDraft(draft)} type="button">Continue editing <Icon name="arrow" size={16} /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="drafts-empty">
                    <span><Icon name="clock" size={24} /></span>
                    <h2>No saved drafts</h2>
                    <p>Events you save before publishing will appear here.</p>
                    <button onClick={() => setVenueView("event")} type="button">Create an event</button>
                  </div>
                )}
              </section>
            )}
          </div>
        </main>
      ) : page === "venue-public" ? (
        <main className="public-venue-page">
          <section className="public-venue-hero">
            <img src={venueProfileImage} alt="The Corner Room’s intimate stage and bar" />
            <div className="public-venue-hero-overlay" />
            <button className="public-venue-back" onClick={() => navigate("discover")} type="button"><Icon name="arrow" size={16} /> Back to Discover</button>
            <div className="public-venue-identity">
              <span className="venue-profile-logo">CR</span>
              <div><span>BAR & LISTENING ROOM</span><h1>The Corner Room</h1><p><Icon name="map" size={14} /> Logan Square, Chicago · 0.8 mi away</p></div>
            </div>
          </section>

          <section className="public-venue-shell">
            <div className="public-venue-actions">
              <span><i /> Usually responds within a day</span>
              <div>
                <button onClick={() => showNotice("The Corner Room was saved.")} type="button"><Icon name="heart" size={17} /> Save venue</button>
                <button onClick={() => openMessages("businesses", "corner-room")} type="button"><Icon name="message" size={17} /> Message venue</button>
              </div>
            </div>

            <div className="public-venue-layout">
              <div className="public-venue-main">
                <section className="public-venue-card">
                  <span className="section-kicker">ABOUT THE VENUE</span>
                  <h2>A neighborhood room built for close listening.</h2>
                  <p>{venueAbout}</p>
                  <div className="profile-tags"><span>Intimate</span><span>Warm</span><span>Neighborhood spot</span><span>Artist-friendly</span></div>
                </section>

                <section className="public-venue-card">
                  <div className="public-venue-section-heading">
                    <div><span className="section-kicker">INSIDE THE ROOM</span><h2>Photos & videos</h2></div>
                    <span>4 items</span>
                  </div>
                  <div className="venue-media-grid public-media-grid">
                    <button className="venue-media-large" onClick={() => showNotice("Venue interior photo opened.")} type="button"><img src={venueProfileImage} alt="The Corner Room interior" /><span>Interior & stage</span></button>
                    <button onClick={() => showNotice("Live performance video opened.")} type="button"><img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=700" alt="Band performing in the room" /><span className="venue-video-badge"><Icon name="arrow" size={14} /> VIDEO</span><span>Friday night live</span></button>
                    <button onClick={() => showNotice("Bar photo opened.")} type="button"><img src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=700" alt="The Corner Room bar" /><span>Our bar</span></button>
                    <button onClick={() => showNotice("Crowd video opened.")} type="button"><img src="https://images.unsplash.com/photo-1504704911898-68304a7d2807?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=700" alt="Audience at a small show" /><span className="venue-video-badge"><Icon name="arrow" size={14} /> VIDEO</span><span>A night in the room</span></button>
                  </div>
                </section>

                <section className="public-venue-card">
                  <div className="public-venue-section-heading">
                    <div><span className="section-kicker">PAST ANNOUNCEMENTS</span><h2>What they’ve hosted</h2></div>
                    <span>{pastAnnouncements.length} announcements</span>
                  </div>
                  <p className="public-announcement-intro">Past announcements help you understand the artists, formats, and kinds of nights this venue regularly supports.</p>
                  <div className="public-announcement-list">
                    {pastAnnouncements.map((announcement) => (
                      <article key={announcement.id}>
                        <span className="public-announcement-date"><Icon name="calendar" size={17} /></span>
                        <div>
                          <span>{announcement.eventDate} · {announcement.status}</span>
                          <h3>{announcement.title}</h3>
                          <p>{announcement.description}</p>
                          <div className="announcement-tags">{announcement.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        </div>
                        <button onClick={() => showNotice(`${announcement.title} announcement opened.`)} type="button"><Icon name="arrow" size={17} /></button>
                      </article>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="public-venue-aside">
                <section className="public-venue-card public-venue-facts">
                  <span className="section-kicker">AT A GLANCE</span>
                  <dl>
                    <div><dt><Icon name="user" size={17} /> Capacity</dt><dd>75 guests</dd></div>
                    <div><dt><Icon name="music" size={17} /> Stage</dt><dd>12 × 8 ft</dd></div>
                    <div><dt><Icon name="clock" size={17} /> Show nights</dt><dd>Thu–Sun</dd></div>
                    <div><dt><Icon name="ticket" size={17} /> Typical pay</dt><dd>$200–$450</dd></div>
                  </dl>
                </section>
                <section className="public-venue-card public-venue-links">
                  <span className="section-kicker">FIND THEM ONLINE</span>
                  <button onClick={() => showNotice(`${venueInstagram} opened.`)} type="button"><Icon name="instagram" size={18} /><span><strong>Instagram</strong><small>{venueInstagram}</small></span><Icon name="arrow" size={15} /></button>
                  <button onClick={() => showNotice(`${venueWebsite} opened.`)} type="button"><Icon name="arrow" size={18} /><span><strong>Website</strong><small>{venueWebsite}</small></span><Icon name="arrow" size={15} /></button>
                </section>
                <section className="public-venue-booking">
                  <Icon name="spark" size={20} />
                  <h2>Want to play here?</h2>
                  <p>See current openings from The Corner Room and let them know you’re interested.</p>
                  <button onClick={() => navigate("discover")} type="button">View open calls <Icon name="arrow" size={16} /></button>
                </section>
              </aside>
            </div>
          </section>
        </main>
      ) : page === "discover" ? <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Icon name="spark" size={15} /> Chicago’s live performer network</div>
            <h1>Find your next<br /><em>stage.</em></h1>
            <p>Discover local venues looking for artists like you. Book the gig, meet your crowd, and keep the music moving.</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-photo">
              <img src="https://images.unsplash.com/photo-1485686531765-ba63b07845a7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900" alt="" />
            </div>
            <div className="floating-card gig-card">
              <span className="floating-icon"><Icon name="calendar" size={18} /></span>
              <span><small>Tonight nearby</small><strong>8 open stages</strong></span>
            </div>
            <div className="floating-card match-card">
              <span className="match-avatars"><b>JL</b><b>TN</b><b>+4</b></span>
              <span><small>Artists connected</small><strong>this week</strong></span>
            </div>
          </div>
          <div className="search-panel">
            <label className="search-field">
              <Icon name="search" />
              <span><small>What</small><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Venue, genre, or vibe" /></span>
            </label>
            <span className="search-divider" />
            <label className="search-field">
              <Icon name="map" />
              <span><small>Where</small><input value={location} onChange={(event) => setLocation(event.target.value)} /></span>
            </label>
            <button className="search-button" onClick={() => document.getElementById("openings")?.scrollIntoView({ behavior: "smooth" })} type="button">
              Search gigs <Icon name="arrow" size={18} />
            </button>
          </div>
        </section>

        <section className="content-section" id="openings">
          <div className="section-heading">
            <div>
              <span className="section-kicker">OPEN CALLS</span>
              <h2>Stages waiting for you</h2>
              <p>Fresh opportunities from venues in and around {location || "your city"}.</p>
            </div>
            <button className="text-button" onClick={() => setGenre("All genres")} type="button">View all openings <Icon name="arrow" size={18} /></button>
          </div>

          <div className="filter-row" aria-label="Filter gigs">
            {["All genres", "Indie", "Folk", "Jazz", "Soul", "Alt-rock"].map((item) => (
              <Pill key={item} active={genre === item} onClick={() => setGenre(item)}>{item}</Pill>
            ))}
            <Pill><Icon name="calendar" size={16} /> Any date <Icon name="chevron" size={15} /></Pill>
          </div>

          {filteredVenues.length ? (
            <div className="venue-grid">
              {filteredVenues.map((venue, index) => (
                <article className={`venue-card ${index === 0 ? "featured" : ""}`} key={venue.id}>
                  <div className="venue-image">
                    <img src={venue.image} alt={`${venue.name} live music atmosphere`} />
                    <span className="distance"><Icon name="map" size={14} /> {venue.distance}</span>
                    <button
                      className={`save-button ${saved.includes(venue.id) ? "saved" : ""}`}
                      aria-label={saved.includes(venue.id) ? `Unsave ${venue.name}` : `Save ${venue.name}`}
                      onClick={() => toggleSaved(venue.id)}
                      type="button"
                    >
                      <Icon name="heart" size={19} filled={saved.includes(venue.id)} />
                    </button>
                    {index === 0 && <div className="image-overlay"><span>{venue.type}</span><strong>{venue.name}</strong></div>}
                  </div>
                  <div className="venue-body">
                    {index !== 0 && <><span className="venue-type">{venue.type}</span><h3>{venue.name}</h3></>}
                    <div className="venue-location">{venue.location} <span>•</span> {venue.capacity} cap</div>
                    {index === 0 && <button className="venue-profile-link" onClick={() => navigate("venue-public")} type="button">View venue profile <Icon name="arrow" size={14} /></button>}
                    <div className="genre-list">
                      {venue.genres.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="gig-details">
                      <div><Icon name="calendar" size={18} /><span><small>AVAILABLE DATE</small><strong>{venue.date} · {venue.time}</strong></span></div>
                      <div><Icon name="music" size={18} /><span><small>COMPENSATION</small><strong>{venue.pay}</strong></span></div>
                    </div>
                    <button className="apply-button" onClick={() => showNotice(`Your interest was sent to ${venue.name}.`)} type="button">
                      I’m interested <Icon name="arrow" size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="music" size={28} />
              <h3>No stages found yet</h3>
              <p>Try a different genre or clear your search to see more local openings.</p>
              <button onClick={() => { setGenre("All genres"); setQuery(""); }} type="button">Clear filters</button>
            </div>
          )}
        </section>

        <section className="people-section">
          <div className="people-intro">
            <div>
              <span className="section-kicker">CREATIVE COMMUNITY</span>
              <h2>Find your people.<br />Make something live.</h2>
            </div>
            <div className="people-intro-copy">
              <p>Connect with musicians, stand-up comedians, poets, storytellers, dancers, and more creatives building the local scene.</p>
              <button onClick={() => navigate("community")} type="button">
                Explore the community <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>

          <div className="discipline-strip" aria-label="Creative disciplines">
            {["All creatives", "Musicians", "Comedians", "Poets", "Storytellers", "Dancers", "More"].map((item, index) => (
              <span className={index === 0 ? "active" : ""} key={item}>{item}</span>
            ))}
          </div>

          <div className="performer-grid">
            {performers.slice(0, 4).map((performer) => {
              const isConnected = connected.includes(performer.id);
              return (
                <article className="performer-card" key={performer.id}>
                  <div className="performer-photo">
                    <img src={performer.image} alt={`${performer.name}, ${performer.discipline}`} />
                    <span className="available-dot">Open to connect</span>
                  </div>
                  <div className="performer-info">
                    <span className="performer-discipline">{performer.discipline}</span>
                    <h3>{performer.name}</h3>
                    <p className="performer-location"><Icon name="map" size={14} /> {performer.location}</p>
                    <div className="looking-for">
                      <small>LOOKING FOR</small>
                      <strong>{performer.lookingFor}</strong>
                    </div>
                    <div className="performer-tags">
                      {performer.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <button
                      className={isConnected ? "connected" : ""}
                      onClick={() => {
                        setConnected((current) => isConnected ? current.filter((id) => id !== performer.id) : [...current, performer.id]);
                        showNotice(isConnected ? `Connection with ${performer.name} removed.` : `Connection request sent to ${performer.name}.`);
                      }}
                      type="button"
                    >
                      {isConnected ? "Request sent" : "Connect"} <Icon name={isConnected ? "spark" : "arrow"} size={17} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="community-banner">
          <div className="community-image">
            <img src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000" alt="Band performing together on a local stage" />
          </div>
          <div className="community-copy">
            <span className="section-kicker light">BUILT FOR THE LOCAL SCENE</span>
            <h2>This is where<br />creatives meet.</h2>
            <p>Find artists across Chicago who are ready to collaborate, share a lineup, trade ideas, and make something live.</p>
            <button onClick={() => navigate("community")} type="button">Meet local artists <Icon name="arrow" size={18} /></button>
          </div>
        </section>
      </main> : page === "community" ? (
        <main className="community-page">
          <section className="community-hero">
            <div>
              <div className="eyebrow"><Icon name="spark" size={15} /> CHICAGO’S CREATIVE COMMUNITY</div>
              <h1>This is where<br /><em>creatives meet.</em></h1>
              <p>Connect with performers across disciplines, find your next collaborator, and build something worth gathering for.</p>
            </div>
            <div className="community-hero-collage" aria-hidden="true">
              {performers.slice(0, 4).map((performer, index) => (
                <img className={`collage-image collage-${index + 1}`} key={performer.id} src={performer.image} alt="" />
              ))}
              <span><strong>120+</strong> creatives nearby</span>
            </div>
          </section>

          <section className="community-directory">
            <div className="directory-heading">
              <div>
                <span className="section-kicker">FIND YOUR PEOPLE</span>
                <h2>Creatives in Chicago</h2>
                <p>Browse artists who are open to collaborating, joining a lineup, or starting something new.</p>
              </div>
              <button onClick={() => showNotice("Your performer profile is ready to update.")} type="button">
                <Icon name="user" size={17} /> Update your profile
              </button>
            </div>

            <div className="category-sort" aria-label="Sort creatives by category">
              <span>Sort by category</span>
              <div>
                {["All creatives", "Musicians", "Comedians", "Poets", "Storytellers", "Dancers", "Multidisciplinary"].map((category) => (
                  <Pill
                    active={communityCategory === category}
                    key={category}
                    onClick={() => setCommunityCategory(category)}
                  >
                    {category}
                  </Pill>
                ))}
              </div>
            </div>

            <div className="community-grid">
              {communityPerformers.map((performer) => {
                const isConnected = connected.includes(performer.id);
                return (
                  <article className="performer-card" key={performer.id}>
                    <div className="performer-photo">
                      <img src={performer.image} alt={`${performer.name}, ${performer.discipline}`} />
                      <span className="available-dot">Open to connect</span>
                    </div>
                    <div className="performer-info">
                      <span className="performer-discipline">{performer.discipline}</span>
                      <h3>{performer.name}</h3>
                      <p className="performer-location"><Icon name="map" size={14} /> {performer.location}</p>
                      <div className="looking-for">
                        <small>LOOKING FOR</small>
                        <strong>{performer.lookingFor}</strong>
                      </div>
                      <div className="performer-tags">
                        {performer.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      <button
                        className={isConnected ? "connected" : ""}
                        onClick={() => {
                          setConnected((current) => isConnected ? current.filter((id) => id !== performer.id) : [...current, performer.id]);
                          showNotice(isConnected ? `Connection with ${performer.name} removed.` : `Connection request sent to ${performer.name}.`);
                        }}
                        type="button"
                      >
                        {isConnected ? "Request sent" : "Connect"} <Icon name={isConnected ? "spark" : "arrow"} size={17} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      ) : page === "gigs" ? (
        <main className="gigs-page">
          <section className="gigs-hero">
            <div className="gigs-hero-copy">
              <div className="eyebrow"><Icon name="spark" size={15} /> YOUR PERFORMER WORKSPACE</div>
              <h1>Your next show,<br /><em>all in one place.</em></h1>
              <p>Track bookings, stay on top of venue details, and keep your calendar moving.</p>
            </div>
            <div className="gigs-month-card">
              <div className="month-card-top">
                <span>March</span>
                <strong>3 booked</strong>
              </div>
              <div className="mini-calendar" aria-label="March booking calendar">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <small key={`${day}-${index}`}>{day}</small>)}
                {[17, 18, 19, 20, 21, 22, 23].map((day) => (
                  <span className={day === 19 ? "booked" : ""} key={day}>{day}</span>
                ))}
              </div>
              <div className="month-card-footer"><span /><p><strong>Next up</strong> Wed, Mar 19 at Sleeping Village</p></div>
            </div>
          </section>

          <section className="gigs-content">
            <div className="gigs-heading">
              <div>
                <span className="section-kicker">YOUR BOOKINGS</span>
                <h2>My gigs</h2>
              </div>
              <button className="find-gigs-button" onClick={() => navigate("discover")} type="button">
                Find more gigs <Icon name="arrow" size={18} />
              </button>
            </div>

            <div className="gig-tabs" role="tablist" aria-label="Gig status">
              <button className={gigTab === "upcoming" ? "active" : ""} onClick={() => setGigTab("upcoming")} role="tab" type="button">
                Upcoming <span>3</span>
              </button>
              <button className={gigTab === "applications" ? "active" : ""} onClick={() => setGigTab("applications")} role="tab" type="button">
                Applications <span>3</span>
              </button>
              <button className={gigTab === "past" ? "active" : ""} onClick={() => setGigTab("past")} role="tab" type="button">
                Past
              </button>
            </div>

            {gigTab === "upcoming" && (
              <div className="gigs-layout">
                <div className="booking-list">
                  {bookedGigs.map((gig, index) => (
                    <article className={`booking-card ${index === 0 ? "next-gig" : ""}`} key={gig.id}>
                      <div className="booking-date"><strong>{gig.date.split(" ")[1]}</strong><span>{gig.date.split(" ")[0]}</span></div>
                      <img src={gig.image} alt={`${gig.venue} stage`} />
                      <div className="booking-main">
                        <div className="booking-status-row">
                          <span className={`booking-status ${gig.status === "Needs details" ? "needs-details" : ""}`}>
                            <Icon name={gig.status === "Confirmed" ? "check" : "clock"} size={13} /> {gig.status}
                          </span>
                          {index === 0 && <span className="next-label">NEXT GIG</span>}
                        </div>
                        <h3>{gig.event}</h3>
                        <p className="booking-venue">{gig.venue} <span>•</span> {gig.neighborhood}</p>
                        <div className="booking-meta">
                          <span><Icon name="clock" size={16} /> {gig.day} · {gig.time}</span>
                          <span><Icon name="ticket" size={16} /> {gig.pay}</span>
                        </div>
                      </div>
                      <div className="booking-actions">
                        <button aria-label={`More options for ${gig.event}`} type="button"><Icon name="more" /></button>
                        <button onClick={() => showNotice(`Opening details for ${gig.event}.`)} type="button">View details <Icon name="arrow" size={16} /></button>
                      </div>
                    </article>
                  ))}
                </div>

                <aside className="gigs-sidebar">
                  <div className="action-card">
                    <span className="action-icon"><Icon name="check" /></span>
                    <div>
                      <span className="section-kicker">YOU’RE ALL SET</span>
                      <h3>Ready for Wednesday</h3>
                      <p>Your arrival time and set details are confirmed with Sleeping Village.</p>
                    </div>
                    <button onClick={() => openMessages("businesses", "sleeping-village")} type="button">Message venue <Icon name="message" size={17} /></button>
                  </div>
                  <div className="gig-stats">
                    <div><strong>5</strong><span>Shows this year</span></div>
                    <div><strong>$1.2k</strong><span>Booked earnings</span></div>
                  </div>
                  <button className="calendar-link" onClick={() => showNotice("Calendar sync is ready to connect.")} type="button">
                    <span><Icon name="calendar" /><span><strong>Sync your calendar</strong><small>Never miss a call time</small></span></span>
                    <Icon name="arrow" size={17} />
                  </button>
                </aside>
              </div>
            )}

            {gigTab === "applications" && (
              <div className="applications-list">
                {applications.map((application) => (
                  <article key={application.venue}>
                    <span className="application-mark"><Icon name="music" /></span>
                    <div><h3>{application.venue}</h3><p>{application.role}</p></div>
                    <span className="application-sent">{application.sent}</span>
                    <span className={`application-status ${application.status === "Viewed" ? "viewed" : ""}`}>{application.status}</span>
                    <button aria-label={`View ${application.venue} application`} onClick={() => showNotice(`${application.venue} application opened.`)} type="button"><Icon name="arrow" /></button>
                  </article>
                ))}
              </div>
            )}

            {gigTab === "past" && (
              <div className="empty-state gigs-empty">
                <Icon name="calendar" size={28} />
                <h3>Your past shows will live here</h3>
                <p>Once a gig wraps, you’ll find its details and venue connection in this archive.</p>
              </div>
            )}
          </section>
        </main>
      ) : page === "messages" ? (
        <main className="messages-page">
          <section className="messages-intro">
            <div>
              <span className="section-kicker">YOUR CONVERSATIONS</span>
              <h1>Messages</h1>
              <p>Keep the creative plans and booking details moving.</p>
            </div>
            <button onClick={() => showNotice("Choose an artist or venue to start a new conversation.")} type="button">
              <Icon name="message" size={17} /> New message
            </button>
          </section>

          <section className="messages-workspace">
            <aside className="inbox-panel">
              <div className="message-tabs" role="tablist" aria-label="Conversation type">
                <button
                  className={messageTab === "artists" ? "active" : ""}
                  onClick={() => {
                    setMessageTab("artists");
                    setSelectedConversation("maya");
                  }}
                  role="tab"
                  type="button"
                >
                  Artists <span>2</span>
                </button>
                <button
                  className={messageTab === "businesses" ? "active" : ""}
                  onClick={() => {
                    setMessageTab("businesses");
                    setSelectedConversation("sleeping-village");
                  }}
                  role="tab"
                  type="button"
                >
                  Venues & businesses <span>1</span>
                </button>
              </div>

              <label className="inbox-search">
                <Icon name="search" size={17} />
                <input
                  onChange={(event) => setMessageQuery(event.target.value)}
                  placeholder="Search conversations"
                  value={messageQuery}
                />
              </label>

              <div className="conversation-list">
                {visibleConversations.map((conversation) => (
                  <button
                    className={selectedConversation === conversation.id ? "active" : ""}
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    type="button"
                  >
                    <span className="conversation-avatar">
                      <img src={conversation.image} alt="" />
                      <i />
                    </span>
                    <span className="conversation-copy">
                      <span><strong>{conversation.name}</strong><small>{conversation.time}</small></span>
                      <em>{conversation.role}</em>
                      <span><p>{conversation.preview}</p>{conversation.unread > 0 && <b>{conversation.unread}</b>}</span>
                    </span>
                  </button>
                ))}
                {!visibleConversations.length && (
                  <div className="conversation-empty">
                    <Icon name="search" />
                    <span>No conversations found</span>
                  </div>
                )}
              </div>
            </aside>

            <div className="thread-panel">
              <header className="thread-header">
                <div>
                  <span className="conversation-avatar large">
                    <img src={activeConversation.image} alt="" />
                    <i />
                  </span>
                  <span><strong>{activeConversation.name}</strong><small>{activeConversation.role} · Active now</small></span>
                </div>
                <button aria-label="Conversation options" type="button"><Icon name="more" /></button>
              </header>

              <div className="thread-context">
                {messageTab === "businesses" ? (
                  <>
                    <span className="thread-context-icon"><Icon name="calendar" size={18} /></span>
                    <span><small>UPCOMING BOOKING</small><strong>Wednesday Night Sessions · Mar 19</strong></span>
                    <button onClick={() => navigate("gigs")} type="button">View gig <Icon name="arrow" size={15} /></button>
                  </>
                ) : (
                  <>
                    <span className="thread-context-icon"><Icon name="spark" size={18} /></span>
                    <span><small>CREATIVE CONNECTION</small><strong>Planning a spring songwriter showcase</strong></span>
                    <button onClick={() => showNotice("Shared project opened.")} type="button">View plan <Icon name="arrow" size={15} /></button>
                  </>
                )}
              </div>

              <div className="thread-messages">
                <span className="thread-date">TODAY</span>
                {messageTab === "artists" ? (
                  <>
                    <div className="message-bubble received">
                      <p>Hey! I saw you’re putting together a spring showcase. Are you still looking for another songwriter?</p>
                      <span>10:31 AM</span>
                    </div>
                    <div className="message-bubble sent">
                      <p>Definitely. We’re building a four-artist round and your sound would fit perfectly.</p>
                      <span>10:36 AM · Read</span>
                    </div>
                    <div className="message-bubble received">
                      <p>I’d love to join the lineup. What time are you thinking, and should I bring my full band?</p>
                      <span>10:42 AM</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="message-bubble received">
                      <p>Hi Alex, we’re excited to have you for Wednesday Night Sessions next week.</p>
                      <span>9:12 AM</span>
                    </div>
                    <div className="message-bubble received">
                      <p>Your arrival time is 7:30 PM, with a quick line check at 8:00. Your 45-minute set begins at 9:00.</p>
                      <span>9:14 AM</span>
                    </div>
                    <div className="message-bubble sent">
                      <p>Perfect, thank you. I’ll be there at 7:30 with my guitar and pedalboard.</p>
                      <span>9:17 AM · Read</span>
                    </div>
                  </>
                )}
              </div>

              <form
                className="message-composer"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!draft.trim()) return;
                  showNotice(`Message sent to ${activeConversation.name}.`);
                  setDraft("");
                }}
              >
                <button aria-label="Add attachment" onClick={() => showNotice("Choose a file to attach.")} type="button">+</button>
                <input
                  aria-label={`Message ${activeConversation.name}`}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={`Message ${activeConversation.name}`}
                  value={draft}
                />
                <button aria-label="Send message" disabled={!draft.trim()} type="submit"><Icon name="arrow" size={18} /></button>
              </form>
            </div>
          </section>
        </main>
      ) : page === "network" ? (
        <main className="network-page">
          <section className="network-intro">
            <div>
              <div className="eyebrow"><Icon name="spark" size={15} /> YOUR CREATIVE CIRCLE</div>
              <h1>What’s happening<br /><em>in your network.</em></h1>
              <p>Follow the work, show up for your people, and find out where your connections are performing next.</p>
            </div>
            <div className="network-intro-stat">
              <span className="network-avatar-stack">
                {performers.slice(0, 4).map((performer) => <img key={performer.id} src={performer.image} alt="" />)}
              </span>
              <span><strong>12 connections</strong><small>3 active today</small></span>
            </div>
          </section>

          <section className="network-shell">
            <div className="network-main">
              <div className="network-toolbar">
                <div>
                  <button className={networkFilter === "all" ? "active" : ""} onClick={() => setNetworkFilter("all")} type="button">All activity</button>
                  <button className={networkFilter === "shows" ? "active" : ""} onClick={() => setNetworkFilter("shows")} type="button">Show signups</button>
                  <button className={networkFilter === "updates" ? "active" : ""} onClick={() => setNetworkFilter("updates")} type="button">Updates</button>
                </div>
                <button onClick={() => showNotice("Post composer opened.")} type="button">+ Share an update</button>
              </div>

              <div className="network-feed">
                {visibleNetworkPosts.map((post) => {
                  const isCheered = cheeredPosts.includes(post.id);
                  return (
                    <article className={`network-post ${post.kind === "signup" ? "signup-post" : ""}`} key={post.id}>
                      <header>
                        <span className="network-post-avatar"><img src={post.image} alt="" /><i /></span>
                        <div><strong>{post.name}</strong><span>{post.role} · {post.time}</span></div>
                        <button aria-label={`More options for ${post.name}’s post`} type="button"><Icon name="more" /></button>
                      </header>

                      {post.kind === "signup" ? (
                        <div className="signup-activity">
                          <span className="signup-icon"><Icon name="calendar" /></span>
                          <div>
                            <p><strong>{post.name}</strong> signed up at <strong>{post.venue}</strong> on <strong>{post.date}</strong>.</p>
                            <span>{post.detail}</span>
                          </div>
                          <button onClick={() => navigate("gigs")} type="button">View show <Icon name="arrow" size={16} /></button>
                        </div>
                      ) : (
                        <>
                          <p className="network-post-copy">{post.text}</p>
                          {post.postImage && <img className="network-post-image" src={post.postImage} alt={`${post.name} shared an update`} />}
                        </>
                      )}

                      <footer>
                        <button
                          className={isCheered ? "active" : ""}
                          onClick={() => setCheeredPosts((current) => isCheered ? current.filter((id) => id !== post.id) : [...current, post.id])}
                          type="button"
                        >
                          <Icon name="heart" size={17} filled={isCheered} /> {post.cheers + (isCheered ? 1 : 0)} cheers
                        </button>
                        <button onClick={() => showNotice(`Comments on ${post.name}’s update opened.`)} type="button"><Icon name="message" size={17} /> {post.comments} comments</button>
                      </footer>
                    </article>
                  );
                })}
              </div>
            </div>

            <aside className="network-sidebar">
              <section className="network-side-card">
                <span className="section-kicker">COMING UP</span>
                <h2>Your network on stage</h2>
                <div className="network-upcoming">
                  {networkPosts.filter((post) => post.kind === "signup").map((post) => (
                    <div key={post.id}>
                      <img src={post.image} alt="" />
                      <span><strong>{post.name}</strong><small>{post.venue} · {post.date}</small></span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setNetworkFilter("shows")} type="button">See all show activity <Icon name="arrow" size={16} /></button>
              </section>

              <section className="network-side-card network-discover">
                <span className="section-kicker">GROW YOUR CIRCLE</span>
                <h2>Meet more creatives</h2>
                <p>Find artists across disciplines who are open to collaborating.</p>
                <button onClick={() => navigate("community")} type="button">Explore community <Icon name="arrow" size={16} /></button>
              </section>
            </aside>
          </section>
        </main>
      ) : (
        <main className="profile-page">
          <section className="profile-cover">
            <img src="https://images.unsplash.com/photo-1485686531765-ba63b07845a7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1600" alt="" />
            <button onClick={() => showNotice("Choose a new cover photo.")} type="button"><Icon name="spark" size={16} /> Change cover</button>
          </section>

          <section className="profile-shell">
            <div className="profile-identity">
              <div className="profile-avatar">
                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=500" alt="Alex Morgan" />
                <button aria-label="Change profile photo" onClick={() => showNotice("Choose a new profile photo.")} type="button">+</button>
              </div>
              <div className="profile-name">
                <span className="profile-availability"><i /> Available for bookings</span>
                <h1>Alex Morgan</h1>
                <p>Singer-songwriter <span>•</span> Chicago, IL</p>
                <div className={`profile-instagram ${instagramLinked ? "linked" : ""}`}>
                  <Icon name="instagram" size={15} />
                  <span>{instagramLinked ? "@alexmorganmusic" : "Instagram"}</span>
                  <button
                    onClick={() => {
                      setInstagramLinked((current) => !current);
                      showNotice(instagramLinked ? "Instagram account disconnected." : "Instagram account connected.");
                    }}
                    type="button"
                  >
                    {instagramLinked ? "Disconnect" : "Link account"}
                  </button>
                </div>
              </div>
              <div className="profile-actions">
                <button onClick={() => showNotice("Public profile link copied.")} type="button">Share profile</button>
                <div className="profile-edit-actions">
                  <button onClick={() => showNotice("Profile editing enabled.")} type="button"><Icon name="user" size={16} /> Edit profile</button>
                  <button disabled={authBusy} onClick={handleLogout} type="button">{authBusy ? "Signing out..." : "Sign out"}</button>
                </div>
              </div>
            </div>

            <div className="profile-layout">
              <div className="profile-main">
                <section className="profile-card profile-about">
                  <div className="profile-section-heading">
                    <div><span className="section-kicker">ABOUT</span><h2>My story</h2></div>
                    <button aria-label="Edit bio" onClick={() => showNotice("Bio editor opened.")} type="button">Edit</button>
                  </div>
                  <p>I’m a Chicago-based singer-songwriter making warm, story-driven indie folk. My live sets move between intimate acoustic moments and full-band arrangements, with songs inspired by late-night train rides, neighborhood bars, and the people who make this city feel like home.</p>
                  <div className="profile-tags">
                    <span>Indie folk</span><span>Acoustic</span><span>Songwriting</span><span>Solo or full band</span>
                  </div>
                </section>

                <section className="profile-card">
                  <div className="profile-section-heading">
                    <div><span className="section-kicker">FEATURED MEDIA</span><h2>See me perform</h2></div>
                    <button onClick={() => showNotice("Add a photo, video, or audio link.")} type="button">+ Add media</button>
                  </div>
                  <div className="profile-media-grid">
                    <button className="profile-media-featured" onClick={() => showNotice("Performance video opened.")} type="button">
                      <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900" alt="Alex performing with a band" />
                      <span className="media-play"><Icon name="arrow" size={18} /></span>
                      <span><strong>Live at The Hideout</strong><small>Original song · 4:18</small></span>
                    </button>
                    <button onClick={() => showNotice("Acoustic session opened.")} type="button">
                      <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600" alt="Acoustic performance" />
                      <span><strong>Kitchen session</strong><small>Acoustic · 3:42</small></span>
                    </button>
                    <button onClick={() => showNotice("Song recording opened.")} type="button">
                      <img src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=600" alt="Recording studio microphone" />
                      <span><strong>Northbound</strong><small>Latest single · 3:56</small></span>
                    </button>
                  </div>
                </section>

                <section className="profile-card">
                  <div className="profile-section-heading">
                    <div><span className="section-kicker">UPCOMING</span><h2>Shows</h2></div>
                    <button onClick={() => navigate("gigs")} type="button">View all gigs</button>
                  </div>
                  <div className="profile-show-list">
                    {bookedGigs.slice(0, 2).map((gig) => (
                      <article key={gig.id}>
                        <span className="profile-show-date"><strong>{gig.date.split(" ")[1]}</strong><small>{gig.date.split(" ")[0]}</small></span>
                        <div><strong>{gig.event}</strong><span>{gig.venue} · {gig.neighborhood}</span></div>
                        <button onClick={() => showNotice(`${gig.event} details opened.`)} type="button"><Icon name="arrow" size={17} /></button>
                      </article>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="profile-sidebar">
                <section className="profile-completion">
                  <div><span>PROFILE STRENGTH</span><strong>82%</strong></div>
                  <span className="completion-track"><i /></span>
                  <h3>Your profile is looking good</h3>
                  <p>Add a performance rate and two more photos to help venues know you’re the right fit.</p>
                  <button onClick={() => showNotice("Profile checklist opened.")} type="button">Finish profile <Icon name="arrow" size={16} /></button>
                </section>

                <section className="profile-card profile-details">
                  <div className="profile-section-heading">
                    <div><span className="section-kicker">DETAILS</span><h2>At a glance</h2></div>
                  </div>
                  <dl>
                    <div><dt><Icon name="music" size={17} /> Performs as</dt><dd>Solo, duo, full band</dd></div>
                    <div><dt><Icon name="map" size={17} /> Travels up to</dt><dd>25 miles</dd></div>
                    <div><dt><Icon name="clock" size={17} /> Typical set</dt><dd>45–90 minutes</dd></div>
                    <div><dt><Icon name="ticket" size={17} /> Starting at</dt><dd>$250</dd></div>
                  </dl>
                </section>

                <section className="profile-card profile-social-proof">
                  <span className="section-kicker">BOOKD COMMUNITY</span>
                  <div><strong>12</strong><span>connections</span></div>
                  <div><strong>5</strong><span>shows booked</span></div>
                  <div><strong>3</strong><span>venue relationships</span></div>
                </section>
              </aside>
            </div>
          </section>
        </main>
      )}

      {page !== "signup" && page !== "verify" && page !== "venue" && <nav className="mobile-nav" aria-label="Mobile navigation">
        <button className={page === "discover" ? "active" : ""} onClick={() => navigate("discover")} type="button"><Icon name="home" /><span>Discover</span></button>
        <button className={page === "gigs" ? "active" : ""} onClick={() => navigate("gigs")} type="button"><Icon name="calendar" /><span>My gigs</span></button>
        <button className={page === "network" ? "active" : ""} onClick={() => navigate("network")} type="button"><Icon name="heart" /><span>Network</span></button>
        <button className={page === "messages" ? "active" : ""} onClick={() => openMessages(messageTab)} type="button"><Icon name="message" /><span>Inbox</span></button>
        <button className={page === "profile" ? "active" : ""} onClick={() => navigate("profile")} type="button"><Icon name="user" /><span>Profile</span></button>
      </nav>}
    </div>
  );
}
