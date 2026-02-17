import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'models/category.dart';

const List<Category> initialCategories = [
  Category(
    id: '1',
    name: 'Travel & Places',
    description: 'From exotic beaches to bustling cities',
    iconName: 'Map',
    color: 'blue',
    words: ['Eiffel Tower', 'Great Wall', 'Grand Canyon', 'Machu Picchu', 'Venice', 'Tokyo', 'Sahara Desert', 'New York', 'Amazon Rainforest', 'Mount Everest'],
    hints: {
      'Eiffel Tower': 'Famous iron landmark',
      'Great Wall': 'Ancient long fortification',
      'Grand Canyon': 'Massive natural gorge',
      'Machu Picchu': 'Incan mountain city',
      'Venice': 'City of canals',
      'Tokyo': 'Bustling neon metropolis',
      'Sahara Desert': 'Enormous hot wasteland',
      'New York': 'The Big Apple',
      'Amazon Rainforest': 'World\'s largest tropical jungle',
      'Mount Everest': 'Highest peak on Earth'
    }
  ),
  Category(
    id: '2',
    name: 'Food & Drinks',
    description: 'Delicious treats and refreshing beverages',
    iconName: 'Coffee',
    color: 'orange',
    words: ['Pizza', 'Sushi', 'Hamburger', 'Taco', 'Pasta', 'Ice Cream', 'Croissant', 'Steak', 'Pancake', 'Salad'],
    hints: {
      'Pizza': 'Italian round dough with cheese',
      'Sushi': 'Japanese rice and fish',
      'Hamburger': 'Beef patty in a bun',
      'Taco': 'Mexican shell with filling',
      'Pasta': 'Italian wheat noodles',
      'Ice Cream': 'Frozen sweet dairy',
      'Croissant': 'Flaky French pastry',
      'Steak': 'Thick cut of grilled beef',
      'Pancake': 'Flat breakfast cake',
      'Salad': 'Bowl of mixed greens'
    }
  ),
  Category(
    id: '3',
    name: 'Animals',
    description: 'Creatures from around the world',
    iconName: 'Dog',
    color: 'green',
    words: ['Lion', 'Elephant', 'Giraffe', 'Penguin', 'Kangaroo', 'Dolphin', 'Tiger', 'Panda', 'Eagle', 'Octopus'],
    hints: {
      'Lion': 'King of the jungle',
      'Elephant': 'Large animal with trunk',
      'Giraffe': 'Long-necked spotted mammal',
      'Penguin': 'Flightless bird in tuxedo',
      'Kangaroo': 'Australian jumping mammal',
      'Dolphin': 'Intelligent aquatic mammal',
      'Tiger': 'Large striped feline',
      'Panda': 'Bamboo-eating bear',
      'Eagle': 'Majestic bird of prey',
      'Octopus': 'Eight-armed sea creature'
    }
  ),
  Category(
    id: '4',
    name: 'Sports & Games',
    description: 'Physical activities and competitive play',
    iconName: 'Trophy',
    color: 'red',
    words: ['Football', 'Basketball', 'Tennis', 'Golf', 'Swimming', 'Boxing', 'Chess', 'Cricket', 'Baseball', 'Volleyball'],
    hints: {
      'Football': 'World\'s most popular sport',
      'Basketball': 'Hoop and ball game',
      'Tennis': 'Racket and net game',
      'Golf': 'Club and small ball sport',
      'Swimming': 'Movement through water',
      'Boxing': 'Combat sport with gloves',
      'Chess': 'Strategic board game',
      'Cricket': 'Bat and ball game with wickets',
      'Baseball': 'Diamond-shaped field game',
      'Volleyball': 'Ball game over a high net'
    }
  ),
  Category(
    id: '5',
    name: 'Movies & TV',
    description: 'Cinema classics and trending shows',
    iconName: 'Film',
    color: 'purple',
    words: ['Star Wars', 'Jurassic Park', 'The Matrix', 'Harry Potter', 'Inception', 'The Godfather', 'Avatar', 'Titanic', 'Gladiator', 'Interstellar'],
    hints: {
      'Star Wars': 'Epic space opera saga',
      'Jurassic Park': 'Dinosaur theme park disaster',
      'The Matrix': 'Virtual reality sci-fi',
      'Harry Potter': 'Wizarding school adventure',
      'Inception': 'Dream within a dream heist',
      'The Godfather': 'Mafia family drama',
      'Avatar': 'Blue aliens on Pandora',
      'Titanic': 'Unsinkable ship disaster',
      'Gladiator': 'Roman arena combat',
      'Interstellar': 'Space travel and time dilation'
    }
  ),
  Category(
    id: '6',
    name: 'Music',
    description: 'Instruments, genres, and famous icons',
    iconName: 'Music',
    color: 'pink',
    words: ['Guitar', 'Piano', 'Drums', 'Violin', 'Saxophone', 'Trumpet', 'Flute', 'Cello', 'Harp', 'Microphone'],
    hints: {
      'Guitar': 'Six-stringed plucked instrument',
      'Piano': 'Large keyboard instrument',
      'Drums': 'Percussion set',
      'Violin': 'Small bowed string instrument',
      'Saxophone': 'Brass woodwind instrument',
      'Trumpet': 'High-pitched brass instrument',
      'Flute': 'Slender woodwind instrument',
      'Cello': 'Large bowed string instrument',
      'Harp': 'Large triangular string instrument',
      'Microphone': 'Device to amplify voice'
    }
  ),
  Category(
    id: '7',
    name: 'Science & Tech',
    description: 'Modern marvels and natural phenomena',
    iconName: 'Cpu',
    color: 'cyan',
    words: ['Internet', 'Smartphone', 'Robot', 'SpaceX', 'Artificial Intelligence', 'Electricity', 'Microscope', 'Telescope', 'DNA', 'Black Hole'],
    hints: {
      'Internet': 'Global network of computers',
      'Smartphone': 'Pocket-sized computer and phone',
      'Robot': 'Programmable mechanical entity',
      'SpaceX': 'Private space exploration company',
      'Artificial Intelligence': 'Machine learning and cognition',
      'Electricity': 'Flow of electric charge',
      'Microscope': 'Tool to see tiny things',
      'Telescope': 'Tool to see distant stars',
      'DNA': 'Genetic blueprint of life',
      'Black Hole': 'Region of infinite gravity'
    }
  ),
  Category(
    id: '8',
    name: 'History',
    description: 'Famous eras and world-changing events',
    iconName: 'History',
    color: 'yellow',
    words: ['Ancient Egypt', 'Roman Empire', 'World War II', 'French Revolution', 'Industrial Revolution', 'Renaissance', 'Cold War', 'Vikings', 'Moon Landing', 'Magna Carta'],
    hints: {
      'Ancient Egypt': 'Land of pyramids and pharaohs',
      'Roman Empire': 'Vast ancient Mediterranean power',
      'World War II': 'Global conflict of the 1940s',
      'French Revolution': 'Fall of the French monarchy',
      'Industrial Revolution': 'Shift to machine manufacturing',
      'Renaissance': 'Rebirth of art and learning',
      'Cold War': 'Tension between US and USSR',
      'Vikings': 'Norse explorers and warriors',
      'Moon Landing': 'One small step for man',
      'Magna Carta': 'Historic charter of liberties'
    }
  ),
  Category(
    id: '9',
    name: 'Objects',
    description: 'Common everyday items and tools',
    iconName: 'Package',
    color: 'slate',
    words: ['Umbrella', 'Glasses', 'Wristwatch', 'Flashlight', 'Backpack', 'Hammer', 'Bicycle', 'Camera', 'Key', 'Mirror'],
    hints: {
      'Umbrella': 'Portable rain protection',
      'Glasses': 'Visual aid worn on face',
      'Wristwatch': 'Timepiece worn on arm',
      'Flashlight': 'Portable electric light',
      'Backpack': 'Bag carried on the back',
      'Hammer': 'Tool for hitting nails',
      'Bicycle': 'Two-wheeled human-powered vehicle',
      'Camera': 'Device for capturing images',
      'Key': 'Metal tool to open locks',
      'Mirror': 'Reflective glass surface'
    }
  ),
];

const Map<String, IconData> iconMap = {
  'Map': LucideIcons.map,
  'Coffee': LucideIcons.coffee,
  'Dog': LucideIcons.dog,
  'Trophy': LucideIcons.trophy,
  'Film': LucideIcons.film,
  'Music': LucideIcons.music,
  'Cpu': LucideIcons.cpu,
  'History': LucideIcons.history,
  'Package': LucideIcons.package,
  'Plus': LucideIcons.plus,
};

const Map<String, Color> colorMap = {
  'blue': Colors.blue,
  'orange': Colors.orange,
  'green': Colors.green,
  'red': Colors.red,
  'purple': Colors.purple,
  'pink': Colors.pink,
  'cyan': Colors.cyan,
  'yellow': Colors.yellow,
  'slate': Colors.blueGrey,
};
