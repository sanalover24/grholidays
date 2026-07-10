export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
  location?: string;
  accommodation?: string;
  meals: string[];
}

export interface TourPackage {
  id: string;
  title: string;
  imageSrc: string;
  duration: string;
  location: string;
  groupSize: string;
  price?: string;
  slug: string;
  overview: {
    text: string;
    highlights: string[];
  };
  itinerary: TourItineraryDay[];
}

export interface TourCategory {
  id: string;
  title: string;
  heroImage: string;
  description: string;
  packages: TourPackage[];
}

const dummyItinerary = [
  {
    day: 1,
    title: "Arrival and Welcome",
    description: "Arrive at the airport where our representative will greet you. Transfer to your luxury accommodation and spend the day relaxing and acclimating to the beautiful surroundings.",
    location: "Base City",
    accommodation: "Luxury Resort & Spa",
    meals: ["Dinner"]
  },
  {
    day: 2,
    title: "Guided Exploration",
    description: "Embark on a guided tour to discover the main highlights of the region. Enjoy a mix of cultural immersion, stunning landscapes, and local culinary delights.",
    location: "Main Attractions",
    accommodation: "Luxury Resort & Spa",
    meals: ["Breakfast", "Lunch"]
  },
  {
    day: 3,
    title: "Leisure and Departure",
    description: "Enjoy a final morning at your leisure. After breakfast, you will be transferred to the airport for your departure flight. Take home unforgettable memories.",
    meals: ["Breakfast"]
  }
];

export const toursData: Record<string, TourCategory> = {
  beach: {
    id: "beach",
    title: "Beach Tours",
    heroImage: "https://images.unsplash.com/photo-1544473244-f6895e69ce8d?q=80&w=2070&auto=format&fit=crop",
    description: "Discover the pristine coastlines, golden sands, and crystal-clear waters of Sri Lanka. Perfect for relaxation, surfing, and unwinding under the tropical sun.",
    packages: [
      {
        id: "b1",
        title: "Southern Coastal Escape",
        imageSrc: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=800&auto=format&fit=crop",
        duration: "5 Days / 4 Nights",
        location: "Bentota, Mirissa",
        groupSize: "Flexible (Private & Groups)",
        price: "From $499",
        slug: "southern-coastal-escape",
        overview: {
          text: "Experience the ultimate beach getaway along Sri Lanka's stunning southern coast. Relax on golden sands, witness majestic whales in Mirissa, and unwind in luxurious beachfront resorts.",
          highlights: ["Whale watching in Mirissa", "Relaxing on Bentota beach", "Luxury beachfront accommodation", "Water sports and snorkeling"]
        },
        itinerary: dummyItinerary
      },
      {
        id: "b2",
        title: "East Coast Surfing Adventure",
        imageSrc: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=800&auto=format&fit=crop",
        duration: "7 Days / 6 Nights",
        location: "Arugam Bay, Trincomalee",
        groupSize: "Flexible (Private & Groups)",
        price: "From $650",
        slug: "east-coast-surfing",
        overview: {
          text: "Ride the waves at Arugam Bay, renowned as one of the best surfing destinations in the world. Enjoy the laid-back vibe and pristine beaches of the East Coast.",
          highlights: ["Surfing at Arugam Bay", "Pigeon Island snorkeling", "Trincomalee city tour", "Beachside BBQs"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  cultural: {
    id: "cultural",
    title: "Cultural Tours",
    heroImage: "https://images.unsplash.com/photo-1583226279603-51bf934a36be?q=80&w=2070&auto=format&fit=crop",
    description: "Journey through centuries of history. Explore ancient kingdoms, majestic ruins, and vibrant local traditions that shape the soul of Sri Lanka.",
    packages: [
      {
        id: "c1",
        title: "Cultural Triangle Explorer",
        imageSrc: "https://images.unsplash.com/photo-1582230058474-3253b236dc9f?q=80&w=800&auto=format&fit=crop",
        duration: "6 Days / 5 Nights",
        location: "Sigiriya, Polonnaruwa, Dambulla",
        groupSize: "Flexible (Private & Groups)",
        price: "From $580",
        slug: "cultural-triangle",
        overview: {
          text: "Step back in time as you explore Sri Lanka's famed Cultural Triangle. Climb the magnificent Sigiriya Rock Fortress, wander through the ancient city of Polonnaruwa, and marvel at the Dambulla Cave Temple.",
          highlights: ["Sigiriya Rock Fortress climb", "Ancient ruins of Polonnaruwa", "Dambulla Cave Temple", "Minneriya National Park safari"]
        },
        itinerary: dummyItinerary
      },
      {
        id: "colombo-1",
        title: "Chalo Colombo, Haalo Sri Lanka",
        imageSrc: "/Colombo-1-scaled.avif",
        duration: "3 Days / 2 Nights",
        location: "Colombo",
        groupSize: "Flexible (Private & Groups)",
        slug: "chalo-colombo",
        overview: {
          text: "Colombo is a vibrant coastal capital where the energy of the city meets the calm of the Indian Ocean. Located just a short journey from India, it offers an ideal blend of convenience and discovery. The city brings together colonial heritage, modern urban experiences, bustling markets, and a diverse dining landscape that reflects its rich cultural influences.",
          highlights: [
            "Accommodation at Cinnamon Hotels & Resorts",
            "Return air ticket (AMD-CMB-AMD) by Fits Air – Economy Class",
            "Return airport transfers (private air-conditioned vehicle)",
            "English-speaking chauffeur/ national guide throughout the tour",
            "All inter-hotel transfers included"
          ]
        },
        itinerary: [
          {
            day: 1,
            title: "Arrival in Colombo",
            description: "Just minutes from the airport, Colombo is the perfect starting point for an urban escape. Settle into your hotel and enjoy the vibrant city lights.",
            location: "Colombo",
            accommodation: "Cinnamon Life at City of Dreams",
            meals: []
          },
          {
            day: 2,
            title: "Explore the City",
            description: "The city invites travellers to experience its vibrant culinary offerings, lively streets, and sweeping ocean views, bringing a refreshing energy to every moment.",
            location: "Colombo",
            accommodation: "Cinnamon Life at City of Dreams",
            meals: ["Breakfast"]
          },
          {
            day: 3,
            title: "Departure",
            description: "You will be transferred to the airport in time for your departure flight. Until Next Time, Ayubowan!",
            meals: ["Breakfast"]
          }
        ]
      }
    ]
  },
  adventure: {
    id: "adventure",
    title: "Adventure Tours",
    heroImage: "https://images.unsplash.com/photo-1620919131011-8979fc6ec8eb?q=80&w=2070&auto=format&fit=crop",
    description: "For the thrill-seekers. White water rafting, mountain hiking, and exploring the lush rainforests await those looking for an adrenaline rush.",
    packages: [
      {
        id: "a1",
        title: "Kitulgala Rafting Thrill",
        imageSrc: "https://images.unsplash.com/photo-1534015697693-02f54a84976c?q=80&w=800&auto=format&fit=crop",
        duration: "4 Days / 3 Nights",
        location: "Kitulgala, Adam's Peak",
        groupSize: "Flexible (Private & Groups)",
        price: "From $420",
        slug: "kitulgala-rafting",
        overview: {
          text: "Experience the rush of white water rafting in Kitulgala and hike the scenic trails of Adam's Peak.",
          highlights: ["White water rafting", "Rainforest trekking", "Waterfall abseiling"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  wildlife: {
    id: "wildlife",
    title: "Wildlife Tours",
    heroImage: "https://images.unsplash.com/photo-1580979532454-b586022e3995?q=80&w=2070&auto=format&fit=crop",
    description: "Encounter majestic elephants, elusive leopards, and a spectacular array of birdlife in their natural habitats across our famous national parks.",
    packages: [
      {
        id: "w1",
        title: "Yala Leopard Safari",
        imageSrc: "https://images.unsplash.com/photo-1579546059882-72c0c4431535?q=80&w=800&auto=format&fit=crop",
        duration: "5 Days / 4 Nights",
        location: "Yala, Udawalawe",
        groupSize: "Flexible (Private & Groups)",
        price: "From $750",
        slug: "yala-safari",
        overview: {
          text: "Get up close and personal with Sri Lanka's incredible wildlife on a thrilling safari through Yala National Park.",
          highlights: ["Leopard spotting in Yala", "Elephant gatherings in Udawalawe", "Bird watching"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  ayurvedic: {
    id: "ayurvedic",
    title: "Ayurvedic Tours",
    heroImage: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop",
    description: "Rejuvenate your mind, body, and soul with traditional Ayurvedic therapies, meditation, and yoga retreats in serene environments.",
    packages: [
      {
        id: "ay1",
        title: "Wellness & Rejuvenation Retreat",
        imageSrc: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop",
        duration: "10 Days / 9 Nights",
        location: "Wadduwa, Beruwala",
        groupSize: "Flexible (Private & Groups)",
        price: "From $1,200",
        slug: "wellness-retreat",
        overview: {
          text: "Restore your balance with ancient Ayurvedic treatments, daily yoga, and healthy cuisine in a tranquil coastal setting.",
          highlights: ["Daily Ayurvedic massages", "Yoga and meditation sessions", "Healthy, organic meals"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  "hill-country": {
    id: "hill-country",
    title: "Hill Country Tours",
    heroImage: "https://images.unsplash.com/photo-1596773297587-f1388b030431?q=80&w=2070&auto=format&fit=crop",
    description: "Experience the cool climates, endless rolling tea estates, and misty mountains of Sri Lanka's beautiful central highlands.",
    packages: [
      {
        id: "h1",
        title: "Tea Country Express",
        imageSrc: "https://images.unsplash.com/photo-1596773539265-f48a1b65e900?q=80&w=800&auto=format&fit=crop",
        duration: "4 Days / 3 Nights",
        location: "Nuwara Eliya, Ella",
        groupSize: "Flexible (Private & Groups)",
        price: "From $450",
        slug: "tea-country-express",
        overview: {
          text: "Journey through the emerald hills of Sri Lanka's tea country, enjoying cool breezes and stunning panoramic views.",
          highlights: ["Scenic train ride to Ella", "Tea factory visit and tasting", "Hike to Little Adam's Peak"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  honeymoon: {
    id: "honeymoon",
    title: "Honeymoon Tours",
    heroImage: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop",
    description: "Celebrate love in the most romantic settings. Luxury hotels, secluded beaches, and breathtaking views for an unforgettable beginning.",
    packages: [
      {
        id: "hm1",
        title: "Romantic Escape",
        imageSrc: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=800&auto=format&fit=crop",
        duration: "7 Days / 6 Nights",
        location: "Kandy, Nuwara Eliya, Galle",
        groupSize: "Couples",
        price: "From $1,500",
        slug: "romantic-escape",
        overview: {
          text: "A perfectly curated romantic journey blending luxury stays, private dinners, and unforgettable shared experiences.",
          highlights: ["Private candlelit dinners", "Luxury boutique hotel stays", "Romantic sunset cruises"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  family: {
    id: "family",
    title: "Family Tours",
    heroImage: "https://images.unsplash.com/photo-1542038596-f9fa3a9db90a?q=80&w=2070&auto=format&fit=crop",
    description: "Engaging and comfortable itineraries designed for families, blending fun activities, gentle adventures, and relaxing moments.",
    packages: [
      {
        id: "f1",
        title: "Family Fun Adventure",
        imageSrc: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
        duration: "8 Days / 7 Nights",
        location: "Sigiriya, Kandy, Bentota",
        groupSize: "Families (up to 6)",
        price: "From $1,800",
        slug: "family-fun",
        overview: {
          text: "A family-friendly itinerary designed to keep both kids and adults entertained, with spacious accommodations and gentle activities.",
          highlights: ["Elephant orphanage visit", "Safe, family-friendly beaches", "Interactive cultural shows"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  golf: {
    id: "golf",
    title: "Golf Tours",
    heroImage: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=2070&auto=format&fit=crop",
    description: "Play on some of Asia's most scenic golf courses, set against the backdrop of colonial heritage and stunning natural landscapes.",
    packages: [
      {
        id: "g1",
        title: "Victoria Golf Retreat",
        imageSrc: "https://images.unsplash.com/photo-1535136029863-4a3e2ad6beb4?q=80&w=800&auto=format&fit=crop",
        duration: "5 Days / 4 Nights",
        location: "Kandy, Colombo",
        groupSize: "Flexible (Private & Groups)",
        price: "From $900",
        slug: "victoria-golf",
        overview: {
          text: "Tee off at the spectacular Victoria Golf Resort in Kandy, surrounded by the scenic Knuckles Mountain Range.",
          highlights: ["Rounds at Victoria Golf Resort", "Luxury golf club accommodation", "Kandy city sightseeing"]
        },
        itinerary: dummyItinerary
      }
    ]
  },
  ramayana: {
    id: "ramayana",
    title: "Ramayana Tours",
    heroImage: "https://images.unsplash.com/photo-1600021616147-38435d644efb?q=80&w=2070&auto=format&fit=crop",
    description: "Trace the epic mythological trail of the Ramayana. Visit ancient temples and sacred sites deeply connected to the legendary story.",
    packages: [
      {
        id: "r1",
        title: "Ramayana Trail",
        imageSrc: "https://images.unsplash.com/photo-1632296066162-875fdfba1052?q=80&w=800&auto=format&fit=crop",
        duration: "8 Days / 7 Nights",
        location: "Sigiriya, Trincomalee, Nuwara Eliya",
        groupSize: "Flexible (Private & Groups)",
        price: "From $850",
        slug: "ramayana-trail",
        overview: {
          text: "Embark on a spiritual journey tracing the legendary Ramayana trail across Sri Lanka's most sacred sites.",
          highlights: ["Visit Seetha Amman Temple", "Explore Ravana Falls", "Trincomalee Koneswaram Temple"]
        },
        itinerary: dummyItinerary
      }
    ]
  }
};
