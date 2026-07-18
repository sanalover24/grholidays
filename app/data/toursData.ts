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

export const toursData: Record<string, TourCategory> = {
  beach: {
    id: "beach",
    title: "Beach Tours",
    heroImage: "https://images.unsplash.com/photo-1544473244-f6895e69ce8d?q=80&w=2070&auto=format&fit=crop",
    description: "Discover the pristine coastlines, golden sands, and crystal-clear waters of Sri Lanka. Perfect for relaxation, surfing, and unwinding under the tropical sun.",
    packages: [
      {
            "id": "sleek_4",
            "title": "Beach & Wellness Retreat",
            "imageSrc": "https://sleekholidays.com/images/mirissa-beach.jpg",
            "duration": "7 Days / 6 Nights",
            "location": "Arrival & Bentota, Ayurveda & Spa, Turtles & Hikkaduwa, Galle Fort, Mirissa Relaxation, Whale Watching, Departure",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "beach-wellness-retreat",
            "overview": {
                  "text": "7-day beach and wellness holiday in Sri Lanka. Bentota, Ayurveda spa, Galle Fort, Mirissa and whale watching with Sleek Holidays. From US $825.",
                  "highlights": []
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Arrival & Bentota",
                        "description": "- Arrival & Bentota: Arrive at Bandaranaike International Airport and transfer to a luxury beach resort in Bentota. Enjoy a relaxing afternoon by the Indian Ocean and a welcome dinner at your hotel.",
                        "location": "Arrival & Bentota",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Ayurveda & Spa",
                        "description": "- Ayurveda & Spa: Enjoy an exhilarating morning of water sports on the Madu River estuary, followed by a deeply relaxing traditional Ayurvedic spa session at your resort — a perfect blend of adventure and serenity.",
                        "location": "Ayurveda & Spa",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 3,
                        "title": "Turtles & Hikkaduwa",
                        "description": "- Turtles & Hikkaduwa: Visit the Kosgoda Sea Turtle Conservation Project and watch baby turtles make their first journey to the ocean. Then head to Hikkaduwa for vibrant coral reef snorkeling with tropical fish.",
                        "location": "Turtles & Hikkaduwa",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 4,
                        "title": "Galle Fort",
                        "description": "- Galle Fort: Travel south to Galle. Spend the day exploring the charming cobblestone streets of Galle Dutch Fort — a UNESCO World Heritage Site. Browse boutique shops, art galleries, and colonial-era architecture.",
                        "location": "Galle Fort",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 5,
                        "title": "Mirissa Relaxation",
                        "description": "- Mirissa Relaxation: Head to Mirissa, one of Sri Lanka's most beautiful beaches. Unwind on the pristine golden sands, explore Secret Beach, and enjoy a fresh seafood dinner with a spectacular sunset view.",
                        "location": "Mirissa Relaxation",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 6,
                        "title": "Whale Watching",
                        "description": "- Whale Watching: Early morning boat safari off the coast of Mirissa to spot majestic blue whales — the largest creatures on Earth — along with playful spinner dolphins. An unforgettable ocean experience.",
                        "location": "Whale Watching",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 7,
                        "title": "Departure",
                        "description": "- Departure: Transfer back up the coast to Bandaranaike International Airport for your departure flight, refreshed and rejuvenated from your Sri Lanka wellness escape.",
                        "location": "Departure",
                        "accommodation": "",
                        "meals": []
                  }
            ]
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
            "id": "sleek_1",
            "title": "Sri Lanka Highlights",
            "imageSrc": "https://sleekholidays.com/images/sigiriya_rock.png",
            "duration": "5 Days / 4 Nights",
            "location": "Negombo, Kandy, Galle, Galle City Tour, Departure",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "sri-lanka-highlights",
            "overview": {
                  "text": "Explore the best of Sri Lanka in 5 days. Visit Negombo, Kandy, Ella, and Galle with Sleek Holidays' Sri Lanka Highlights tour package starting from US $722.",
                  "highlights": []
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Arrival → Negombo",
                        "description": "Arrival, beach relaxation & welcome dinner.\n- Arrive at Bandaranaike International Airport: Welcome to Sri Lanka! Our representative will meet you at the airport and transfer you to your hotel in Negombo (~20 mins).\n- Check in to The Negombo Hotel: Relax after your flight: Head to your room to refresh, unpack your bags, and take a good rest so you feel ready for the trip.",
                        "location": "Negombo",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Negombo → Kandy",
                        "description": "Temples, botanical gardens & traditional dance.\n- Pinnawala Elephant Orphanage: Visit the sanctuary to see orphaned elephants and watch them safely from the riverbank as they take their daily bath.\n- Temple of the Sacred Tooth Relic: Visit Sri Lanka's most sacred Buddhist shrine which houses the tooth relic of the Lord Buddha.\n- Royal Botanical Gardens, Peradeniya: Explore the stunning gardens renowned for their collection of orchids and giant Javan fig tree.\n- Cultural Dance Show: End the day with a spectacular traditional Kandyan dance performance featuring fire walking.\n- Ckeck in to Kandy Hotel:",
                        "location": "Kandy",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 3,
                        "title": "Kandy → Galle",
                        "description": "- Check in to Galle Hotel: Check in to your hotel after the long drive. Take some time to freshen up, rest, and relax for the evening.",
                        "location": "Galle",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 4,
                        "title": "Galle City Tour",
                        "description": "Historic fort, cobblestone streets & beaches.\n- Mirissa Sightseeing: Visit the famous Coconut Tree Hill for amazing ocean views and photos, then relax at one of Mirissa's famous cafes.\n- Galle Dutch Fort: Explore this UNESCO World Heritage Site. Wander the charming cobblestone streets and admire the colonial architecture.\n- Boutique Shopping & Beach Time: Visit local boutiques for souvenirs, then relax on a nearby sandy beach to watch the sunset.",
                        "location": "Galle City Tour",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 5,
                        "title": "Departure",
                        "description": "Farewell to the Pearl of the Indian Ocean.\n- Transfer to Airport: Transfer back to Bandaranaike International Airport for your departure flight, taking beautiful memories of Sri Lanka's most iconic sights with you.",
                        "location": "Departure",
                        "accommodation": "",
                        "meals": []
                  }
            ]
      },
      {
            "id": "sleek_3",
            "title": "Cultural Triangle Heritage",
            "imageSrc": "https://sleekholidays.com/images/polonnaruw.jpg",
            "duration": "6 Days / 5 Nights",
            "location": "Arrival & Dambulla, Sigiriya Rock, Polonnaruwa, Anuradhapura, Kandy, Departure",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "cultural-triangle-heritage",
            "overview": {
                  "text": "Explore Sri Lanka's ancient wonders in 6 days. Visit Dambulla, Sigiriya, Polonnaruwa, Anuradhapura and Kandy with Sleek Holidays. From US $855.",
                  "highlights": []
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Arrival & Dambulla",
                        "description": "- Arrival & Dambulla: Welcome to Sri Lanka! Travel to the cultural triangle and visit the magnificent Dambulla Cave Temple, a UNESCO World Heritage Site with over 150 Buddha statues and ancient frescoes.",
                        "location": "Arrival & Dambulla",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Sigiriya Rock",
                        "description": "- Sigiriya Rock: Climb the majestic Sigiriya Lion Rock fortress at sunrise for breathtaking panoramic views. Afterwards, explore a traditional village on a tuk-tuk tour, experiencing authentic Sri Lankan rural life.",
                        "location": "Sigiriya Rock",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 3,
                        "title": "Polonnaruwa",
                        "description": "- Polonnaruwa: Cycle through the ancient ruins of Polonnaruwa, the second capital of ancient Sri Lanka. Explore the Gal Vihara rock sculptures, the Parakrama Samudra reservoir, and the royal palace complex.",
                        "location": "Polonnaruwa",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 4,
                        "title": "Anuradhapura",
                        "description": "- Anuradhapura: Visit the sacred city of Anuradhapura, Sri Lanka's first ancient capital. See the massive Ruwanwelisaya and Jetavanaramaya stupas, and the holy Sri Maha Bodhi tree — a sapling from the original Bodhi tree under which the Buddha attained enlightenment.",
                        "location": "Anuradhapura",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 5,
                        "title": "Kandy",
                        "description": "- Kandy: Travel to Kandy, the cultural capital of Sri Lanka. Visit the revered Temple of the Sacred Tooth Relic (Sri Dalada Maligawa), the Royal Botanical Gardens, and enjoy a spectacular Kandyan cultural dance performance.",
                        "location": "Kandy",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 6,
                        "title": "Departure",
                        "description": "- Departure: Departure transfer to Bandaranaike International Airport, with a deep appreciation of Sri Lanka's 2,500-year-old civilization and UNESCO-protected heritage.",
                        "location": "Departure",
                        "accommodation": "",
                        "meals": []
                  }
            ]
      },
      {
            "id": "colombo-1",
            "title": "Chalo Colombo, Haalo Sri Lanka",
            "imageSrc": "/Colombo-1-scaled.avif",
            "duration": "3 Days / 2 Nights",
            "location": "Colombo",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "chalo-colombo",
            "overview": {
                  "text": "Colombo is a vibrant coastal capital where the energy of the city meets the calm of the Indian Ocean. Located just a short journey from India, it offers an ideal blend of convenience and discovery. The city brings together colonial heritage, modern urban experiences, bustling markets, and a diverse dining landscape that reflects its rich cultural influences.",
                  "highlights": [
                        "Accommodation at Cinnamon Hotels & Resorts",
                        "Return air ticket (AMD-CMB-AMD) by Fits Air – Economy Class",
                        "Return airport transfers (private air-conditioned vehicle)",
                        "English-speaking chauffeur/ national guide throughout the tour",
                        "All inter-hotel transfers included"
                  ]
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Arrival in Colombo",
                        "description": "Just minutes from the airport, Colombo is the perfect starting point for an urban escape. Settle into your hotel and enjoy the vibrant city lights.",
                        "location": "Colombo",
                        "accommodation": "Cinnamon Life at City of Dreams",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Explore the City",
                        "description": "The city invites travellers to experience its vibrant culinary offerings, lively streets, and sweeping ocean views, bringing a refreshing energy to every moment.",
                        "location": "Colombo",
                        "accommodation": "Cinnamon Life at City of Dreams",
                        "meals": [
                              "Breakfast"
                        ]
                  },
                  {
                        "day": 3,
                        "title": "Departure",
                        "description": "You will be transferred to the airport in time for your departure flight. Until Next Time, Ayubowan!",
                        "meals": [
                              "Breakfast"
                        ]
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
            "id": "sleek_5",
            "title": "Sri Lanka Grand Tour",
            "imageSrc": "https://sleekholidays.com/images/ella_tea.png",
            "duration": "14 Days / 13 Nights",
            "location": "Colombo City, Dambulla, Sigiriya & Minneriya, Kandy, Nuwara Eliya, Horton Plains, Scenic Train to Ella, Ella Wonders, Yala National Park, Southern Coast, Beach Leisure, Galle Fort Excursion, Final Sunsets, Departure",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "sri-lanka-grand-tour",
            "overview": {
                  "text": "The ultimate 14-day Sri Lanka Grand Tour covering Colombo, Sigiriya, Kandy, Ella, Yala, Galle and beyond. From US $1,750 with Sleek Holidays.",
                  "highlights": []
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Colombo City",
                        "description": "- Colombo City: Arrive via Colombo's Bandaranaike International Airport. Take a brief evening city tour to see Independence Square, Galle Face Green promenade, and the vibrant Pettah Market.",
                        "location": "Colombo City",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Dambulla",
                        "description": "- Dambulla: Visit the Pinnawala Elephant Orphanage en route to Dambulla. Explore the spectacular Dambulla Cave Temple, a UNESCO World Heritage Site housing over 150 ancient Buddha statues.",
                        "location": "Dambulla",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 3,
                        "title": "Sigiriya & Minneriya",
                        "description": "- Sigiriya & Minneriya: Climb Sigiriya Rock fortress at sunrise for breathtaking views. Afternoon jeep safari at Minneriya National Park to witness the famous \"Elephant Gathering\" — hundreds of elephants congregating.",
                        "location": "Sigiriya & Minneriya",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 4,
                        "title": "Kandy",
                        "description": "- Kandy: Travel to Kandy, the cultural capital. Explore the magnificent Peradeniya Royal Botanical Gardens and the sacred Temple of the Tooth Relic. Evening Kandyan cultural dance performance.",
                        "location": "Kandy",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 5,
                        "title": "Nuwara Eliya",
                        "description": "- Nuwara Eliya: Drive into the misty mountains to Nuwara Eliya. Stop at the breathtaking Ramboda Falls and visit a working tea factory to learn how the world-famous Ceylon Tea is produced.",
                        "location": "Nuwara Eliya",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 6,
                        "title": "Horton Plains",
                        "description": "- Horton Plains: Early morning hike through the cloud forest of Horton Plains National Park to reach \"World's End\" — a dramatic 870-metre sheer cliff with stunning misty valley views.",
                        "location": "Horton Plains",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 7,
                        "title": "Scenic Train to Ella",
                        "description": "- Scenic Train to Ella: Board the famously scenic train from Nanu Oya to Ella — a journey through the clouds, rolling tea estates, and misty mountain tunnels. Arguably the most beautiful train ride in the world.",
                        "location": "Scenic Train to Ella",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 8,
                        "title": "Ella Wonders",
                        "description": "- Ella Wonders: Hike Little Adam's Peak for sweeping views of the valley. Visit the iconic Nine Arch Bridge hidden amid tea estates. Enjoy Ella's cool mountain air and charming café culture.",
                        "location": "Ella Wonders",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 9,
                        "title": "Yala National Park",
                        "description": "- Yala National Park: Journey down to Yala, Sri Lanka's premier national park. Take an evening leopard safari through the dry zone wilderness — home to leopards, elephants, crocodiles, and sloth bears.",
                        "location": "Yala National Park",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 10,
                        "title": "Southern Coast",
                        "description": "- Southern Coast: Travel to the beautiful sunny southern coast. Check in to your beachfront hotel and enjoy the golden sands of Sri Lanka's most pristine coastline stretching from Tangalle to Mirissa.",
                        "location": "Southern Coast",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 11,
                        "title": "Beach Leisure",
                        "description": "- Beach Leisure: A full, gloriously unscheduled day of leisure — swim in the warm Indian Ocean, relax with a book under a palm tree, or try whale watching off the coast of Mirissa.",
                        "location": "Beach Leisure",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 12,
                        "title": "Galle Fort Excursion",
                        "description": "- Galle Fort Excursion: A half-day tour exploring the fascinating history, boutique shops, art galleries, and colonial architecture of Galle Fort — a UNESCO World Heritage Site dating back to 1588.",
                        "location": "Galle Fort Excursion",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 13,
                        "title": "Final Sunsets",
                        "description": "- Final Sunsets: Enjoy your final day sunbathing on the beautiful beaches of Bentota, or try optional water sports — jet-skiing, kayaking, or a relaxing Madu River boat safari through the mangroves.",
                        "location": "Final Sunsets",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 14,
                        "title": "Departure",
                        "description": "- Departure: Private transfer back to Bandaranaike International Airport for your departure flight, with incredible memories of Sri Lanka's most iconic sights from north to south.",
                        "location": "Departure",
                        "accommodation": "",
                        "meals": []
                  }
            ]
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
            "id": "sleek_2",
            "title": "Nature & Wildlife Explorer",
            "imageSrc": "https://sleekholidays.com/images/yala.jpg",
            "duration": "8 Days / 7 Nights",
            "location": "Arrival & Negombo, Sinharaja Forest, Udawalawe National Park, Yala National Park, Nuwara Eliya, Horton Plains, Bentota Relaxation, Departure",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "nature-wildlife-explorer",
            "overview": {
                  "text": "8-day wildlife adventure through Sinharaja, Udawalawe, Yala, Horton Plains and Bentota with Sleek Holidays. Book from US $999.",
                  "highlights": []
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Arrival & Negombo",
                        "description": "- Arrival & Negombo: Welcome to Sri Lanka! Check-in to your resort in Negombo. Enjoy the golden beach sunset and a delicious seafood welcome dinner.",
                        "location": "Arrival & Negombo",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Sinharaja Forest",
                        "description": "- Sinharaja Forest: Travel to Sinharaja Rain Forest Reserve, a UNESCO World Heritage Site. Afternoon guided trek through the pristine jungle to spot endemic bird species, rare reptiles, and vibrant butterflies.",
                        "location": "Sinharaja Forest",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 3,
                        "title": "Udawalawe National Park",
                        "description": "- Udawalawe National Park: Transfer to Udawalawe. Afternoon jeep safari to see large herds of wild elephants grazing freely in their natural habitat. Visit the Elephant Transit Home nearby.",
                        "location": "Udawalawe National Park",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 4,
                        "title": "Yala National Park",
                        "description": "- Yala National Park: Head to Yala, Sri Lanka's most famous national park. Enjoy an exciting evening leopard safari — Yala has one of the highest leopard densities in the world. Also spot crocodiles, sloth bears, and elephants.",
                        "location": "Yala National Park",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 5,
                        "title": "Nuwara Eliya",
                        "description": "- Nuwara Eliya: Travel up to the misty hills of Nuwara Eliya, known as 'Little England'. Visit a working tea factory and experience how Ceylon Tea is made from leaf to cup.",
                        "location": "Nuwara Eliya",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 6,
                        "title": "Horton Plains",
                        "description": "- Horton Plains: Early morning hike in Horton Plains National Park to see the spectacular 'World's End' cliff drop and Baker's Falls. The landscape is utterly otherworldly.",
                        "location": "Horton Plains",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 7,
                        "title": "Bentota Relaxation",
                        "description": "- Bentota Relaxation: Travel down to the pristine beaches of Bentota for relaxation. Optional water sports include jet-skiing, banana boat rides, and kayaking on the Bentota Lagoon.",
                        "location": "Bentota Relaxation",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 8,
                        "title": "Departure",
                        "description": "- Departure: Transfer to Bandaranaike International Airport for your departure flight, carrying memories of Sri Lanka's incredible wildlife and landscapes.",
                        "location": "Departure",
                        "accommodation": "",
                        "meals": []
                  }
            ]
      }
]
  },
  ayurvedic: {
    id: "ayurvedic",
    title: "Ayurvedic Tours",
    heroImage: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop",
    description: "Rejuvenate your mind, body, and soul with traditional Ayurvedic therapies, meditation, and yoga retreats in serene environments.",
    packages: []
  },
  "hill-country": {
    id: "hill-country",
    title: "Hill Country Tours",
    heroImage: "https://images.unsplash.com/photo-1596773297587-f1388b030431?q=80&w=2070&auto=format&fit=crop",
    description: "Experience the cool climates, endless rolling tea estates, and misty mountains of Sri Lanka's beautiful central highlands.",
    packages: []
  },
  honeymoon: {
    id: "honeymoon",
    title: "Honeymoon Tours",
    heroImage: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop",
    description: "Celebrate love in the most romantic settings. Luxury hotels, secluded beaches, and breathtaking views for an unforgettable beginning.",
    packages: [
      {
            "id": "sleek_6",
            "title": "Honeymoon Bliss Escapade",
            "imageSrc": "https://sleekholidays.com/images/trincomalee.jpg",
            "duration": "8 Days / 7 Nights",
            "location": "Colombo, Dambulla, Sigiriya, kandy, Nuwaraeliya, Tissamaharama, Galle, Departure",
            "groupSize": "Flexible (Private & Groups)",
            "slug": "honeymoon-bliss-escapade",
            "overview": {
                  "text": "A romantic 8-day honeymoon in Sri Lanka. Scenic train rides, Yala glamping, private beaches, and sunset dinners. From US $1,530 with Sleek Holidays.",
                  "highlights": []
            },
            "itinerary": [
                  {
                        "day": 1,
                        "title": "Colombo",
                        "description": "- Arrival  → Colombo: Land at Colombo airport, check into your hotel, catch the sunset at 🌊 Galle Face Green Beach, visit the independence square and🛕 Gangaramaya Temple before dinner.",
                        "location": "Colombo",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 2,
                        "title": "Dambulla",
                        "description": "- Colombo → Dambulla 🚗: Scenic 4-5 hr drive through countryside to Dambulla, then explore the UNESCO 🛕 Cave Temple with 150+ Buddha statues and ancient murals. End with an authentic 🍛 rice & curry dinner.",
                        "location": "Dambulla",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 3,
                        "title": "Sigiriya",
                        "description": "- Dambulla City Tour🦁: Sunrise climb of 🦁 Sigiriya Rock Fortress — one of the 8 Wonders of the Ancient World — for 360° views.",
                        "location": "Sigiriya",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 4,
                        "title": "kandy",
                        "description": "- Dambulla → Kandy 🌿: Beautiful 2.5 hr hill-country drive to Kandy, visit Buddhism's most sacred shrine — the 🦷 Temple of the Sacred Tooth Relic. Evening 💃 Kandyan cultural dance show with thrilling fire-walking finale.",
                        "location": "kandy",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 5,
                        "title": "Nuwaraeliya",
                        "description": "- Kandy → Nuwara Eliya 🍃: Morning at 🌺 Royal Botanical Gardens (4,000+ plant species). Scenic drive through endless emerald 🍵 tea plantations to Nuwara Eliya. Stop at a working tea factory. Arrive in \"Little England\" for cool mountain air.",
                        "location": "Nuwaraeliya",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 6,
                        "title": "Tissamaharama",
                        "description": "- Nuwara Eliya → Tissamaharama 🐆: Scenic 4 hr descent from the highlands to the southern dry zone. Check in at Tissamaharama,💡 Tip:Get to bed early tonight — Yala safari starts at 6:00 AM tomorrow!",
                        "location": "Tissamaharama",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 7,
                        "title": "Galle",
                        "description": "- Tissamaharama → Galle 🌊: Morning Yala Safari 🐆 — 6:00 AM departure for the best chance to spot leopards, elephants, sloth bears, crocodiles, and hundreds of bird species in Sri Lanka's most famous wildlife park. After safari, 3-4 hr scenic coastal drive past 🎣 stilt fishermen to Galle. Explore the UNESCO",
                        "location": "Galle",
                        "accommodation": "",
                        "meals": []
                  },
                  {
                        "day": 8,
                        "title": "Departure",
                        "description": "- Departure: Morning swim at 🏖️ Unawatuna Beach. Visit 🐢 Sea Turtle Hatchery in Habaraduwa — learn about conservation and maybe witness a baby turtle release! 2-2.5 hr drive to the airport for your ✈️ departure.",
                        "location": "Departure",
                        "accommodation": "",
                        "meals": []
                  }
            ]
      }
]
  },
  family: {
    id: "family",
    title: "Family Tours",
    heroImage: "https://images.unsplash.com/photo-1542038596-f9fa3a9db90a?q=80&w=2070&auto=format&fit=crop",
    description: "Engaging and comfortable itineraries designed for families, blending fun activities, gentle adventures, and relaxing moments.",
    packages: []
  },
  golf: {
    id: "golf",
    title: "Golf Tours",
    heroImage: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=2070&auto=format&fit=crop",
    description: "Play on some of Asia's most scenic golf courses, set against the backdrop of colonial heritage and stunning natural landscapes.",
    packages: []
  },
  ramayana: {
    id: "ramayana",
    title: "Ramayana Tours",
    heroImage: "https://images.unsplash.com/photo-1600021616147-38435d644efb?q=80&w=2070&auto=format&fit=crop",
    description: "Trace the epic mythological trail of the Ramayana. Visit ancient temples and sacred sites deeply connected to the legendary story.",
    packages: []
  }
};
