const hotels = [
  {
    id: 'h1',
    name: 'Taj Falaknuma Palace',
    city: 'Hyderabad',
    distance: '253 km away',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    category: 'Modern Comfort',
    highlights: ['Charminar View', 'City Center Luxury'],
    price: 180,
    rating: 4.8,
    description: 'Luxury palace hotel with stunning city views and world-class amenities',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 17.3850,
    lng: 78.4867,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 180 },
      suite: { name: 'Royal Suite', pricePerNight: 350 }
    }
  },
  {
    id: 'h2',
    name: 'The Leela Palace',
    city: 'Bengaluru',
    distance: '180 km away',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be',
    category: 'Urban Stay',
    highlights: ['Tech Hub Hotels', 'Rooftop Lounge'],
    price: 220,
    rating: 4.7,
    description: 'Modern luxury hotel in the heart of India\'s Silicon Valley',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 12.9716,
    lng: 77.5946,
    roomTypes: {
      standard: { name: 'Standard Room', pricePerNight: 220 },
      executive: { name: 'Executive Suite', pricePerNight: 400 }
    }
  },
  {
    id: 'h3',
    name: 'The Taj Mahal Palace',
    city: 'Mumbai',
    distance: '500 km away',
    image: 'https://images.unsplash.com/photo-1501117716987-c8e38f2d9f2e',
    category: 'Sea View Luxury',
    highlights: ['Marine Drive', 'Gateway Hotel'],
    price: 280,
    rating: 4.9,
    description: 'Iconic luxury hotel overlooking the Gateway of India',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 18.9220,
    lng: 72.8347,
    roomTypes: {
      deluxe: { name: 'Deluxe Sea View', pricePerNight: 280 },
      presidential: { name: 'Presidential Suite', pricePerNight: 800 }
    }
  },
  {
    id: 'h4',
    name: 'Alila Diwa Goa',
    city: 'Goa',
    distance: '610 km away',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    category: 'Beach Resort',
    highlights: ['Private Beach', 'Poolside Bar'],
    price: 150,
    rating: 4.6,
    description: 'Beachfront resort with private beach access and tropical gardens',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 15.2993,
    lng: 74.1240,
    roomTypes: {
      garden: { name: 'Garden View', pricePerNight: 150 },
      beach: { name: 'Beach Villa', pricePerNight: 300 }
    }
  },
  {
    id: 'h5',
    name: 'Windermere Estate',
    city: 'Munnar',
    distance: '120 km away',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
    category: 'Hill Retreat',
    highlights: ['Tea Garden View', 'Nature Walk'],
    price: 120,
    rating: 4.5,
    description: 'Charming hill station retreat surrounded by tea plantations',
    amenities: ['wifi', 'restaurant', 'parking'],
    lat: 10.0889,
    lng: 77.0595,
    roomTypes: {
      cottage: { name: 'Tea Garden Cottage', pricePerNight: 120 },
      villa: { name: 'Hillside Villa', pricePerNight: 200 }
    }
  },
  {
    id: 'h6',
    name: 'Rambagh Palace',
    city: 'Jaipur',
    distance: '280 km away',
    image: 'https://images.unsplash.com/photo-1613977257362-5c31de9b0b9a',
    category: 'Royal Heritage',
    highlights: ['City Palace', 'Raj Mahal'],
    price: 250,
    rating: 4.8,
    description: 'Former royal palace turned luxury heritage hotel',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 26.9124,
    lng: 75.7873,
    roomTypes: {
      palace: { name: 'Palace Room', pricePerNight: 250 },
      royal: { name: 'Royal Suite', pricePerNight: 500 }
    }
  },
  {
    id: 'h7',
    name: 'JW Marriott Pune',
    city: 'Pune',
    distance: '220 km away',
    image: 'https://images.unsplash.com/photo-1560347876-aeef00ee58a1',
    category: 'Boutique Stay',
    highlights: ['Cultural City', 'Elegant Interiors'],
    price: 140,
    rating: 4.4,
    description: 'Contemporary hotel with elegant design and modern amenities',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 18.5204,
    lng: 73.8567,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 140 },
      suite: { name: 'Executive Suite', pricePerNight: 280 }
    }
  },
  {
    id: 'h8',
    name: 'The Oberoi Udaivilas',
    city: 'Udaipur',
    distance: '420 km away',
    image: 'https://images.unsplash.com/photo-1551887373-6f5bbaedaa18',
    category: 'Lake View Palace',
    highlights: ['Pichola Lake', 'City Palace'],
    price: 320,
    rating: 4.9,
    description: 'Palatial hotel on the banks of Lake Pichola',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 24.5854,
    lng: 73.6793,
    roomTypes: {
      premier: { name: 'Premier Room', pricePerNight: 320 },
      kohinoor: { name: 'Kohinoor Suite', pricePerNight: 900 }
    }
  },
  {
    id: 'h9',
    name: 'ITC Grand Chola',
    city: 'Chennai',
    distance: '363 km away',
    image: 'https://images.unsplash.com/photo-1600047509799-3c3a698ec2e3',
    category: 'Cultural Exploration',
    highlights: ['Marina Beach', 'Kapaleeshwarar Temple'],
    price: 160,
    rating: 4.6,
    description: 'Grand hotel inspired by Chola architecture',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 13.0827,
    lng: 80.2707,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 160 },
      club: { name: 'Club Suite', pricePerNight: 300 }
    }
  },
  {
    id: 'h10',
    name: 'The Oberoi Grand',
    city: 'Kolkata',
    distance: '540 km away',
    image: 'https://images.unsplash.com/photo-1621784562974-c10d87b8b48e',
    category: 'Colonial Charm',
    highlights: ['Victoria Memorial', 'Howrah Bridge'],
    price: 170,
    rating: 4.7,
    description: 'Historic colonial-era hotel with timeless elegance',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 22.5726,
    lng: 88.3639,
    roomTypes: {
      luxury: { name: 'Luxury Room', pricePerNight: 170 },
      grand: { name: 'Grand Suite', pricePerNight: 350 }
    }
  },
  {
    id: 'h11',
    name: 'Brijrama Palace',
    city: 'Varanasi',
    distance: '780 km away',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
    category: 'Spiritual Stay',
    highlights: ['Ganges View', 'Peaceful Ambience'],
    price: 130,
    rating: 4.5,
    description: 'Heritage hotel on the banks of the holy Ganges',
    amenities: ['wifi', 'restaurant', 'parking'],
    lat: 25.3176,
    lng: 82.9739,
    roomTypes: {
      heritage: { name: 'Heritage Room', pricePerNight: 130 },
      palace: { name: 'Palace Suite', pricePerNight: 250 }
    }
  },
  {
    id: 'h12',
    name: 'Ananda in the Himalayas',
    city: 'Rishikesh',
    distance: '890 km away',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f',
    category: 'Mountain Resort',
    highlights: ['Yoga Retreat', 'Ganga Riverfront'],
    price: 280,
    rating: 4.8,
    description: 'Luxury wellness retreat in the Himalayan foothills',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 30.0869,
    lng: 78.2676,
    roomTypes: {
      deluxe: { name: 'Deluxe Valley View', pricePerNight: 280 },
      viceregal: { name: 'Viceregal Suite', pricePerNight: 600 }
    }
  },
  {
    id: 'h13',
    name: 'Taj Savoy Hotel',
    city: 'Ooty',
    distance: '150 km away',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427',
    category: 'Nature Retreat',
    highlights: ['Botanical Gardens', 'Scenic Hills'],
    price: 110,
    rating: 4.4,
    description: 'Colonial-style hotel in the Queen of Hill Stations',
    amenities: ['wifi', 'restaurant', 'parking'],
    lat: 11.4064,
    lng: 76.6932,
    roomTypes: {
      heritage: { name: 'Heritage Room', pricePerNight: 110 },
      suite: { name: 'Hill View Suite', pricePerNight: 200 }
    }
  },
  {
    id: 'h14',
    name: 'The Himalayan',
    city: 'Manali',
    distance: '960 km away',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d9c5b3',
    category: 'Snow Valley Stay',
    highlights: ['Mountain View', 'Ski Resort'],
    price: 190,
    rating: 4.6,
    description: 'Mountain resort with stunning Himalayan views',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 32.2396,
    lng: 77.1887,
    roomTypes: {
      mountain: { name: 'Mountain View', pricePerNight: 190 },
      chalet: { name: 'Alpine Chalet', pricePerNight: 350 }
    }
  },
  {
    id: 'h15',
    name: 'Brunton Boatyard',
    city: 'Kochi',
    distance: '420 km away',
    image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9',
    category: 'Backwater Luxury',
    highlights: ['Seafood Cuisine', 'Cultural Tours'],
    price: 140,
    rating: 4.5,
    description: 'Waterfront hotel with colonial charm and backwater views',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 9.9312,
    lng: 76.2673,
    roomTypes: {
      heritage: { name: 'Heritage Room', pricePerNight: 140 },
      suite: { name: 'Harbour Suite', pricePerNight: 280 }
    }
  },
  {
    id: 'h16',
    name: 'Wildflower Hall',
    city: 'Shimla',
    distance: '910 km away',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
    category: 'Mountain Stay',
    highlights: ['Mall Road', 'Himalayan View'],
    price: 200,
    rating: 4.7,
    description: 'Luxury mountain resort with panoramic Himalayan views',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 31.1048,
    lng: 77.1734,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 200 },
      suite: { name: 'Mountain Suite', pricePerNight: 400 }
    }
  },
  {
    id: 'h17',
    name: 'The Grand Dragon',
    city: 'Leh',
    distance: '1500 km away',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32',
    category: 'Luxury Camp',
    highlights: ['Cold Desert', 'Mountain Peaks'],
    price: 160,
    rating: 4.6,
    description: 'High-altitude luxury hotel with breathtaking mountain views',
    amenities: ['wifi', 'restaurant', 'parking'],
    lat: 34.1526,
    lng: 77.5771,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 160 },
      suite: { name: 'Ladakh Suite', pricePerNight: 320 }
    }
  },
  {
    id: 'h18',
    name: 'The Imperial',
    city: 'Delhi',
    distance: '270 km away',
    image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353',
    category: 'Business Class',
    highlights: ['Connaught Place', 'Red Fort'],
    price: 210,
    rating: 4.7,
    description: 'Historic luxury hotel in the heart of New Delhi',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 28.6139,
    lng: 77.2090,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 210 },
      imperial: { name: 'Imperial Suite', pricePerNight: 500 }
    }
  },
  {
    id: 'h19',
    name: 'The Oberoi Amarvilas',
    city: 'Agra',
    distance: '300 km away',
    image: 'https://images.unsplash.com/photo-1578894381163-e72c17fbe9f1',
    category: 'Romantic Stay',
    highlights: ['Taj Mahal View', 'Mughal Garden'],
    price: 350,
    rating: 4.9,
    description: 'Luxury hotel with uninterrupted views of the Taj Mahal',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 27.1751,
    lng: 78.0421,
    roomTypes: {
      premier: { name: 'Premier Room', pricePerNight: 350 },
      kohinoor: { name: 'Kohinoor Suite', pricePerNight: 1000 }
    }
  },
  {
    id: 'h20',
    name: 'JW Marriott Chandigarh',
    city: 'Chandigarh',
    distance: '330 km away',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
    category: 'Urban Luxury',
    highlights: ['Rose Garden', 'Rock Garden'],
    price: 150,
    rating: 4.5,
    description: 'Modern luxury hotel in India\'s first planned city',
    amenities: ['pool', 'wifi', 'restaurant', 'spa', 'parking'],
    lat: 30.7333,
    lng: 76.7794,
    roomTypes: {
      deluxe: { name: 'Deluxe Room', pricePerNight: 150 },
      suite: { name: 'Executive Suite', pricePerNight: 300 }
    }
  }
];

export default hotels;
