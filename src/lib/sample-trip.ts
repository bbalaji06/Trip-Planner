import type { TripPlan } from "@/types/trip";

export const SAMPLE_JAIPUR_TRIP: TripPlan = {
  id: "sample_jaipur_3d",
  createdAt: "2026-12-01T10:00:00.000Z",
  destination: "Jaipur",
  country: "India",
  tripScope: "domestic",
  days: 3,
  travelers: 2,
  currency: "INR",
  budgetAmount: 22000,
  budgetTier: "moderate",
  interests: ["Culture & History", "Food & Street Eats", "Shopping"],
  overview:
    "A vibrant 3-day royal getaway to the Pink City, blending hilltop forts, ornate palaces, bustling bazaars, and authentic Rajasthani thalis—all comfortably planned in Indian Rupees.",
  bestSeasonTip:
    "October to March offers pleasant daytime weather for fort walks; reach Amber Fort by 8:30 AM to beat midday crowds and heat.",
  localTransitTip:
    "Use Uber/Ola cabs for fort hops and e-rickshaws inside the Walled City; UPI (GPay/PhonePe) is accepted almost everywhere, though keep ₹500 in small notes for local bazaars.",
  centerCoordinates: { lat: 26.9124, lng: 75.7873 },
  budgetBreakdown: {
    accommodation: 8400,
    food: 5200,
    activities: 3600,
    localTransport: 2400,
    totalEstimated: 19600,
  },
  placesToVisit: [
    {
      id: "place_1",
      name: "Amber Fort (Amer Palace)",
      category: "Historic Fort",
      description:
        "Majestic hilltop sandstone and marble fort overlooking Maota Lake, famous for the Sheesh Mahal (Mirror Palace).",
      estimatedCost: 550,
      duration: "2.5 hours",
      bestTime: "8:30 AM - 11:00 AM",
      address: "Devisinghpura, Amer, Jaipur, Rajasthan 302001",
      coordinates: { lat: 26.9855, lng: 75.8513 },
    },
    {
      id: "place_2",
      name: "Hawa Mahal",
      category: "Iconic Landmark",
      description:
        "The iconic five-story pink sandstone Palace of Winds with 953 intricately latticed jharokha windows.",
      estimatedCost: 100,
      duration: "1 hour",
      bestTime: "9:00 AM - 10:30 AM",
      address: "Hawa Mahal Rd, Badi Choupad, Jaipur, Rajasthan 302002",
      coordinates: { lat: 26.9239, lng: 75.8267 },
    },
    {
      id: "place_3",
      name: "City Palace, Jaipur",
      category: "Royal Palace",
      description:
        "Grand complex of courtyards, gardens, and museums in the heart of the Old City, including the famous Peacock Gate.",
      estimatedCost: 600,
      duration: "2 hours",
      bestTime: "11:00 AM - 1:00 PM",
      address: "Tulsi Marg, Gangori Bazaar, J.D.A. Market, Jaipur 302002",
      coordinates: { lat: 26.9258, lng: 75.8237 },
    },
    {
      id: "place_4",
      name: "Nahargarh Fort",
      category: "Sunset Viewpoint",
      description:
        "Aravalli ridge fort offering panoramic sunset views over the entire Pink City skyline.",
      estimatedCost: 100,
      duration: "1.5 hours",
      bestTime: "4:30 PM - 6:30 PM",
      address: "Krishna Nagar, Brahampuri, Jaipur, Rajasthan 302002",
      coordinates: { lat: 26.9373, lng: 75.8155 },
    },
    {
      id: "place_5",
      name: "Patrika Gate",
      category: "Architecture & Photo Spot",
      description:
        "Vibrant hand-painted ceremonial gate at Jawahar Circle celebrating Rajasthani art and heritage.",
      estimatedCost: 0,
      duration: "45 mins",
      bestTime: "7:30 AM - 9:00 AM",
      address: "Jawahar Circle, Malviya Nagar, Jaipur, Rajasthan 302018",
      coordinates: { lat: 26.8431, lng: 75.8012 },
    },
    {
      id: "place_6",
      name: "Johari Bazaar & Bapu Bazaar",
      category: "Local Market",
      description:
        "Bustling heritage markets known for Bandhani textiles, mojari footwear, lac bangles, and Kundan jewelry.",
      estimatedCost: 1500,
      duration: "2 hours",
      bestTime: "5:00 PM - 8:00 PM",
      address: "Johari Bazaar Rd, Pink City, Jaipur, Rajasthan 302003",
      coordinates: { lat: 26.9195, lng: 75.8265 },
    },
  ],
  restaurants: [
    {
      id: "rest_1",
      name: "Laxmi Mishtan Bhandar (LMB)",
      cuisine: "Rajasthani & Mithai",
      priceLevel: "$$",
      estimatedCostPerPerson: 650,
      signatureDish: "Rajasthani Royal Thali & Paneer Ghewar",
      description:
        "Legendary Johari Bazaar institution serving authentic vegetarian thalis, kachoris, and traditional sweets since 1727.",
      address: "No. 98, 99, Johari Bazar Rd, Bapu Bazar, Jaipur 302003",
      coordinates: { lat: 26.9206, lng: 75.8264 },
    },
    {
      id: "rest_2",
      name: "Rawat Mishtan Bhandar",
      cuisine: "Street Food & Snacks",
      priceLevel: "$",
      estimatedCostPerPerson: 250,
      signatureDish: "Pyaaz Kachori & Mawa Kachori",
      description:
        "Jaipur's most iconic morning snack stop near Sindhi Camp, famous for crisp, piping-hot pyaaz kachoris.",
      address: "Station Rd, Sindhi Camp, Jaipur, Rajasthan 302001",
      coordinates: { lat: 26.9212, lng: 75.7995 },
    },
    {
      id: "rest_3",
      name: "Chokhi Dhani Village",
      cuisine: "Traditional Rajasthani",
      priceLevel: "$$$",
      estimatedCostPerPerson: 1100,
      signatureDish: "Dal Baati Churma & Bajra Roti",
      description:
        "Cultural village resort offering folk dances, puppet shows, and an elaborate sit-down Rajasthani feast.",
      address: "12 Miles, Tonk Rd, Sitapura, Jaipur, Rajasthan 302022",
      coordinates: { lat: 26.7681, lng: 75.8342 },
    },
    {
      id: "rest_4",
      name: "Wind View Cafe",
      cuisine: "Cafe & North Indian",
      priceLevel: "$$",
      estimatedCostPerPerson: 450,
      signatureDish: "Masala Chai & Veg Club Sandwich",
      description:
        "Rooftop terrace cafe directly facing Hawa Mahal—ideal for morning coffee and photography.",
      address: "3rd Floor, Rang Bihari Temple, Opposite Hawa Mahal, Jaipur 302002",
      coordinates: { lat: 26.9235, lng: 75.8271 },
    },
    {
      id: "rest_5",
      name: "Handi Restaurant",
      cuisine: "Mughlai & Rajasthani",
      priceLevel: "$$",
      estimatedCostPerPerson: 750,
      signatureDish: "Laal Maas & Handi Meat / Paneer Lababdar",
      description:
        "Classic MI Road dining spot celebrated for slow-cooked Rajasthani and North Indian curries.",
      address: "Opposite GPO, Mirza Ismail Rd, Jaipur, Rajasthan 302001",
      coordinates: { lat: 26.9154, lng: 75.8068 },
    },
  ],
  itinerary: [
    {
      dayNumber: 1,
      theme: "Royal Palaces & The Pink City Heart",
      summary:
        "Start with a rooftop chai overlooking Hawa Mahal, explore City Palace, and shop through Johari Bazaar.",
      activities: [
        {
          timeSlot: "08:30 AM",
          title: "Pyaaz Kachori Breakfast at Rawat",
          type: "food",
          description:
            "Kick off your trip with Jaipur's famous crispy pyaaz kachori and sweet lassi.",
          locationName: "Rawat Mishtan Bhandar",
          estimatedCost: 500,
          tips: "Arrive before 9:30 AM for fresh batches straight from the kadhai.",
          coordinates: { lat: 26.9212, lng: 75.7995 },
        },
        {
          timeSlot: "10:00 AM",
          title: "Hawa Mahal & Wind View Cafe",
          type: "sightseeing",
          description:
            "Tour the Palace of Winds and snap panoramic photos from the terrace cafe across the street.",
          locationName: "Hawa Mahal",
          estimatedCost: 600,
          coordinates: { lat: 26.9239, lng: 75.8267 },
        },
        {
          timeSlot: "12:00 PM",
          title: "City Palace & Jantar Mantar",
          type: "sightseeing",
          description:
            "Explore the royal courtyards, Chandra Mahal museum, and the UNESCO astronomical observatory next door.",
          locationName: "City Palace, Jaipur",
          estimatedCost: 1300,
          coordinates: { lat: 26.9258, lng: 75.8237 },
        },
        {
          timeSlot: "02:30 PM",
          title: "Traditional Thali Lunch at LMB",
          type: "food",
          description:
            "Savor a full Rajasthani thali and paneer ghewar in historic Johari Bazaar.",
          locationName: "Laxmi Mishtan Bhandar (LMB)",
          estimatedCost: 1300,
          coordinates: { lat: 26.9206, lng: 75.8264 },
        },
        {
          timeSlot: "05:30 PM",
          title: "Evening Walk in Johari & Bapu Bazaar",
          type: "activity",
          description:
            "Browse block-printed cottons, leather juttis, and Jaipur blue pottery.",
          locationName: "Johari Bazaar & Bapu Bazaar",
          estimatedCost: 1500,
          coordinates: { lat: 26.9195, lng: 75.8265 },
        },
      ],
    },
    {
      dayNumber: 2,
      theme: "Hilltop Forts & Sunset Views",
      summary:
        "Head north to Amber Fort and Jal Mahal before catching golden hour from Nahargarh Fort.",
      activities: [
        {
          timeSlot: "08:30 AM",
          title: "Amber Fort & Sheesh Mahal",
          type: "sightseeing",
          description:
            "Walk up the grand ramparts to explore Diwan-i-Aam, Ganesh Pol, and the sparkling Mirror Palace.",
          locationName: "Amber Fort (Amer Palace)",
          estimatedCost: 1100,
          tips: "Hire an official audio guide or Rajasthan Tourism guide at the gate.",
          coordinates: { lat: 26.9855, lng: 75.8513 },
        },
        {
          timeSlot: "12:30 PM",
          title: "Jal Mahal Photo Stop & Lunch on MI Road",
          type: "food",
          description:
            "Pause by the serene Water Palace on Man Sagar Lake before enjoying North Indian classics at Handi.",
          locationName: "Handi Restaurant",
          estimatedCost: 1500,
          coordinates: { lat: 26.9154, lng: 75.8068 },
        },
        {
          timeSlot: "04:30 PM",
          title: "Sunset Over Jaipur at Nahargarh Fort",
          type: "sightseeing",
          description:
            "Watch the Pink City light up from the ramparts of Nahargarh along the Aravalli hills.",
          locationName: "Nahargarh Fort",
          estimatedCost: 400,
          coordinates: { lat: 26.9373, lng: 75.8155 },
        },
        {
          timeSlot: "07:30 PM",
          title: "Folk Evening & Dinner at Chokhi Dhani",
          type: "food",
          description:
            "Experience Kalbeliya folk dance, camel rides, and unlimited Dal Baati Churma.",
          locationName: "Chokhi Dhani Village",
          estimatedCost: 2200,
          coordinates: { lat: 26.7681, lng: 75.8342 },
        },
      ],
    },
    {
      dayNumber: 3,
      theme: "Modern Jaipur & Heritage Art",
      summary:
        "A relaxed final day with colorful Patrika Gate, Albert Hall Museum, and souvenir shopping.",
      activities: [
        {
          timeSlot: "08:00 AM",
          title: "Morning Photos at Patrika Gate",
          type: "sightseeing",
          description:
            "Stroll through the intricately painted arches in quiet morning light.",
          locationName: "Patrika Gate",
          estimatedCost: 0,
          coordinates: { lat: 26.8431, lng: 75.8012 },
        },
        {
          timeSlot: "10:30 AM",
          title: "Albert Hall Museum",
          type: "sightseeing",
          description:
            "Visit Rajasthan's oldest museum housed in an Indo-Saracenic landmark in Ram Niwas Garden.",
          locationName: "Albert Hall Museum",
          estimatedCost: 300,
          coordinates: { lat: 26.9116, lng: 75.8195 },
        },
        {
          timeSlot: "01:30 PM",
          title: "Farewell Lassi & Street Snacks",
          type: "food",
          description:
            "Enjoy creamy kulhad lassi on MI Road and pick up packaged ghewar for the journey home.",
          locationName: "MI Road, Jaipur",
          estimatedCost: 600,
          coordinates: { lat: 26.9163, lng: 75.8124 },
        },
      ],
    },
  ],
};
