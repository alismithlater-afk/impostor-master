
import { Category } from './types';

export interface CategoryExtended extends Category {
  color: string;
}

export const INITIAL_CATEGORIES: (Category & { color: string })[] = [
  {
    id: 'movies',
    name: 'Blockbusters',
    description: 'Iconic movies everyone knows.',
    iconName: 'Film',
    color: 'from-red-500 to-rose-700',
    words: [
      'Titanic', 'Avatar', 'The Matrix', 'Inception', 'Gladiator', 'Shrek', 'Frozen', 'Batman', 'Superman', 'Spider-Man', 'Star Wars', 'Harry Potter', 'Jurassic Park', 'The Lion King', 'Toy Story', 'Avengers', 'Joker', 'Interstellar', 'Pulp Fiction', 'The Godfather', 'Jaws', 'Alien', 'Terminator', 'Psycho', 'Up', 'Coco', 'Braveheart', 'Speed', 'Rocky', 'Rambo', 'Barbie', 'Oppenheimer', 'Dune', 'Seven', 'Scream', 'Saw', 'Aladdin', 'Mulan', 'Hercules', 'Tarzan', 'The Shining', 'Inside Out', 'Finding Nemo', 'Parasite', 'Ghostbusters', 'Back to the Future', 'Goodfellas', 'The Dark Knight', 'Mean Girls'
    ],
    hints: {
      'Titanic': 'Iceberg', 'Avatar': 'Blue', 'The Matrix': 'Pill', 'Inception': 'Dream', 'Gladiator': 'Arena', 'Shrek': 'Ogre', 'Frozen': 'Ice', 'Batman': 'Bat', 'Superman': 'Cape', 'Spider-Man': 'Web', 'Star Wars': 'Force', 'Harry Potter': 'Wizard', 'Jurassic Park': 'Dino', 'The Lion King': 'Pride', 'Toy Story': 'Cowboy', 'Avengers': 'Assemble', 'Joker': 'Smile', 'Interstellar': 'Space', 'Pulp Fiction': 'Briefcase', 'The Godfather': 'Offer', 'Jaws': 'Shark', 'Alien': 'Space horror', 'Terminator': 'Robot', 'Psycho': 'Shower', 'Up': 'Balloons', 'Coco': 'Music', 'Braveheart': 'Freedom', 'Speed': 'Bus', 'Rocky': 'Boxing', 'Rambo': 'Soldier', 'Barbie': 'Pink', 'Oppenheimer': 'Bomb', 'Dune': 'Sand', 'Seven': 'Box', 'Scream': 'Mask', 'Saw': 'Game', 'Aladdin': 'Lamp', 'Mulan': 'Sword', 'Hercules': 'Strong', 'Tarzan': 'Jungle', 'The Shining': 'Hotel', 'Inside Out': 'Feelings', 'Finding Nemo': 'Fish', 'Parasite': 'Stairs', 'Ghostbusters': 'Slime', 'Back to the Future': 'Time machine', 'Goodfellas': 'Mobster', 'The Dark Knight': 'Gotham', 'Mean Girls': 'High school'
    }
  },
  {
    id: 'animals',
    name: 'Animal Kingdom',
    description: 'Wild and domestic creatures.',
    iconName: 'Zap',
    color: 'from-amber-600 to-yellow-800',
    words: [
      'Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Kangaroo', 'Koala', 'Penguin', 'Dolphin', 'Whale', 'Shark', 'Octopus', 'Eagle', 'Owl', 'Parrot', 'Snake', 'Turtle', 'Frog', 'Bee', 'Butterfly', 'Wolf', 'Fox', 'Bear', 'Rabbit', 'Squirrel', 'Hamster', 'Horse', 'Cow', 'Pig', 'Sheep', 'Chicken', 'Duck', 'Gorilla', 'Monkey', 'Chimpanzee', 'Lemur', 'Sloth', 'Panda', 'Camel', 'Hippo', 'Rhino', 'Cheetah', 'Deer', 'Peacock', 'Crab', 'Spider', 'Lobster', 'Seal', 'Otter', 'Bat'
    ],
    hints: {
      'Lion': 'King', 'Tiger': 'Stripes', 'Elephant': 'Trunk', 'Giraffe': 'Neck', 'Zebra': 'Black/White', 'Kangaroo': 'Pouch', 'Koala': 'Eucalyptus', 'Penguin': 'Ice', 'Dolphin': 'Smart', 'Whale': 'Huge', 'Shark': 'Teeth', 'Octopus': 'Arms', 'Eagle': 'Fly', 'Owl': 'Hoot', 'Parrot': 'Talk', 'Snake': 'Slither', 'Turtle': 'Shell', 'Frog': 'Leap', 'Bee': 'Buzz', 'Butterfly': 'Wings', 'Wolf': 'Howl', 'Fox': 'Sly', 'Bear': 'Hibernates', 'Rabbit': 'Carrot', 'Squirrel': 'Nut', 'Hamster': 'Wheel', 'Horse': 'Ride', 'Cow': 'Milk', 'Pig': 'Mud', 'Sheep': 'Wool', 'Chicken': 'Egg', 'Duck': 'Quack', 'Gorilla': 'Silverback', 'Monkey': 'Tail', 'Chimpanzee': 'Ape', 'Lemur': 'Madagascar', 'Sloth': 'Slow', 'Panda': 'Bamboo', 'Camel': 'Hump', 'Hippo': 'River', 'Rhino': 'Horn', 'Cheetah': 'Fast', 'Deer': 'Antlers', 'Peacock': 'Feathers', 'Crab': 'Pincers', 'Spider': 'Webs', 'Lobster': 'Claws', 'Seal': 'Flippers', 'Otter': 'Water', 'Bat': 'Night'
    }
  },
  {
    id: 'countries',
    name: 'World Tour',
    description: 'Nations across the globe.',
    iconName: 'Cpu',
    color: 'from-blue-500 to-indigo-900',
    words: [
      'France', 'Italy', 'Spain', 'Germany', 'UK', 'USA', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Japan', 'China', 'India', 'Australia', 'Russia', 'Egypt', 'South Africa', 'Nigeria', 'Kenya', 'Morocco', 'Turkey', 'Greece', 'Norway', 'Sweden', 'Switzerland', 'Austria', 'Netherlands', 'Belgium', 'Portugal', 'Thailand', 'Vietnam', 'Korea', 'Indonesia', 'Philippines', 'Chile', 'Peru', 'Colombia', 'Ireland', 'Iceland', 'Poland', 'Ukraine', 'Denmark', 'Finland', 'Israel', 'Hungary', 'New Zealand', 'Singapore', 'Malaysia', 'Cuba'
    ],
    hints: {
      'France': 'Eiffel', 'Italy': 'Pizza', 'Spain': 'Fiesta', 'Germany': 'Beer', 'UK': 'London', 'USA': 'Liberty', 'Canada': 'Maple', 'Mexico': 'Sombrero', 'Brazil': 'Samba', 'Argentina': 'Tango', 'Japan': 'Sushi', 'China': 'Wall', 'India': 'Spice', 'Australia': 'Outback', 'Russia': 'Cold', 'Egypt': 'Pyramid', 'South Africa': 'Safari', 'Nigeria': 'Lagos', 'Kenya': 'Lion', 'Morocco': 'Desert', 'Turkey': 'Kebabs', 'Greece': 'Athens', 'Norway': 'Fjord', 'Sweden': 'Ikea', 'Switzerland': 'Alps', 'Austria': 'Music', 'Netherlands': 'Tulip', 'Belgium': 'Waffle', 'Portugal': 'Ocean', 'Thailand': 'Temple', 'Vietnam': 'Noodle', 'Korea': 'Seoul', 'Indonesia': 'Island', 'Philippines': 'Beach', 'Chile': 'Long', 'Peru': 'Inca', 'Colombia': 'Coffee', 'Ireland': 'Green', 'Iceland': 'Ice', 'Poland': 'Warsaw', 'Ukraine': 'Sunflower', 'Denmark': 'Lego', 'Finland': 'Sauna', 'Israel': 'Desert', 'Hungary': 'Budapest', 'New Zealand': 'Kiwi', 'Singapore': 'Garden', 'Malaysia': 'Towers', 'Cuba': 'Cigar'
    }
  },
  {
    id: 'videogames',
    name: 'Game Zone',
    description: 'Legends of gaming history.',
    iconName: 'Zap',
    color: 'from-cyan-500 to-blue-700',
    words: [
      'Minecraft', 'Fortnite', 'Roblox', 'Zelda', 'Mario', 'Pokemon', 'Tetris', 'Pac-Man', 'Halo', 'Doom', 'Call of Duty', 'FIFA', 'Grand Theft Auto', 'Red Dead Redemption', 'Overwatch', 'Valorant', 'League of Legends', 'Dota 2', 'Counter-Strike', 'The Sims', 'Animal Crossing', 'Sonic', 'Street Fighter', 'Mortal Kombat', 'Resident Evil', 'Final Fantasy', 'Skyrim', 'Fallout', 'Cyberpunk', 'Elden Ring', 'Dark Souls', 'Bloodborne', 'Portal', 'Half-Life', 'Spyro', 'Crash Bandicoot', 'God of War', 'Uncharted', 'Tomb Raider', 'Metroid', 'Street Fighter', 'Pacman', 'Donkey Kong', 'Witcher', 'Stardew Valley', 'Apex Legends', 'Among Us', 'Bioshock'
    ],
    hints: {
      'Minecraft': 'Blocks', 'Fortnite': 'Battle Royale', 'Roblox': 'Build', 'Zelda': 'Link', 'Mario': 'Plumber', 'Pokemon': 'Catch', 'Tetris': 'Lines', 'Pac-Man': 'Ghosts', 'Halo': 'Spartan', 'Doom': 'Mars', 'Call of Duty': 'War', 'FIFA': 'Soccer', 'Grand Theft Auto': 'Crime', 'Red Dead Redemption': 'Cowboy', 'Overwatch': 'Heroes', 'Valorant': 'Ability', 'League of Legends': 'MOBA', 'Dota 2': 'Valve', 'Counter-Strike': 'Bombsite', 'The Sims': 'House', 'Animal Crossing': 'Island', 'Sonic': 'Hedgehog', 'Street Fighter': 'Fighter', 'Mortal Kombat': 'Fatality', 'Resident Evil': 'Zombies', 'Final Fantasy': 'RPG', 'Skyrim': 'Dragon', 'Fallout': 'Vault', 'Cyberpunk': 'Night City', 'Elden Ring': 'Tarnished', 'Dark Souls': 'Difficult', 'Bloodborne': 'Gothic', 'Portal': 'Cake', 'Half-Life': 'Gordon', 'Spyro': 'Dragon', 'Crash Bandicoot': 'Island', 'God of War': 'Kratos', 'Uncharted': 'Drake', 'Tomb Raider': 'Lara', 'Metroid': 'Samus', 'Donkey Kong': 'Ape', 'Witcher': 'Geralt', 'Stardew Valley': 'Farm', 'Apex Legends': 'Squads', 'Among Us': 'Impostor', 'Bioshock': 'Underwater'
    }
  },
  {
    id: 'household',
    name: 'Humble Abode',
    description: 'Common items in every home.',
    iconName: 'Pizza',
    color: 'from-zinc-500 to-stone-700',
    words: [
      'Chair', 'Table', 'Bed', 'Sofa', 'Lamp', 'Television', 'Fridge', 'Microwave', 'Toaster', 'Kettle', 'Oven', 'Dishwasher', 'Washing Machine', 'Vacuum', 'Mirror', 'Clock', 'Curtains', 'Pillow', 'Blanket', 'Towel', 'Brush', 'Soap', 'Shampoo', 'Plate', 'Spoon', 'Fork', 'Knife', 'Cup', 'Glass', 'Bowl', 'Scissors', 'Pen', 'Pencil', 'Notebook', 'Hammer', 'Screwdriver', 'Ladder', 'Umbrella', 'Keys', 'Wallet', 'Broom', 'Mop', 'Candle', 'Remote', 'Phone', 'Backpack', 'Fan', 'Mirror', 'Toiletry'
    ],
    hints: {
      'Chair': 'Sit', 'Table': 'Eat', 'Bed': 'Sleep', 'Sofa': 'Relax', 'Lamp': 'Light', 'Television': 'Watch', 'Fridge': 'Cold', 'Microwave': 'Heat', 'Toaster': 'Bread', 'Kettle': 'Tea', 'Oven': 'Bake', 'Dishwasher': 'Clean', 'Washing Machine': 'Clothes', 'Vacuum': 'Dust', 'Mirror': 'Reflection', 'Clock': 'Time', 'Curtains': 'Window', 'Pillow': 'Head', 'Blanket': 'Warm', 'Towel': 'Dry', 'Brush': 'Hair', 'Soap': 'Wash', 'Shampoo': 'Scalp', 'Plate': 'Food', 'Spoon': 'Soup', 'Fork': 'Prongs', 'Knife': 'Sharp', 'Cup': 'Drink', 'Glass': 'Clear', 'Bowl': 'Cereal', 'Scissors': 'Cut', 'Pen': 'Ink', 'Pencil': 'Graphite', 'Notebook': 'Write', 'Hammer': 'Nail', 'Screwdriver': 'Screw', 'Ladder': 'Climb', 'Umbrella': 'Rain', 'Keys': 'Lock', 'Wallet': 'Money', 'Broom': 'Sweep', 'Mop': 'Floor', 'Candle': 'Wax', 'Remote': 'Buttons', 'Phone': 'Screen', 'Backpack': 'Straps', 'Fan': 'Spin', 'Toiletry': 'Bathroom'
    }
  },
  {
    id: 'brainrot',
    name: 'Internet Brainrot',
    description: 'Gen Alpha memes and slang.',
    iconName: 'Flame',
    color: 'from-orange-500 to-red-600',
    words: [
      'Skibidi', 'Rizz', 'Gyatt', 'Fanum Tax', 'Mewing', 'Sigma', 'Ohio', 'Grimace Shake', 'Kai Cenat', 'Looksmaxxing', 'Delulu', 'Mogging',
      'Skibidi Toilet', 'Ice Spice', 'Amogus', 'Sus', 'Sussy Baka', 'Pibby', 'Glazing', 'Negative Rizz', 'Gigachad', 'Baby Gronk', 'Livvy Dunne', 'Aura',
      'Cooking', 'Edge', 'Gooning', 'Brainrot', 'Goofy', 'Quandale Dingle', 'Cap', 'Fr', 'Slaps', 'Deadass', 'Pookie', 'Chat', 'Bro', 'Yeet', 'Sus'
    ],
    hints: {
      'Skibidi': 'Toilet', 'Rizz': 'Charisma', 'Gyatt': 'Backside', 'Fanum Tax': 'Bite', 'Mewing': 'Jawline', 'Sigma': 'Outlier', 'Ohio': 'Strange', 'Grimace Shake': 'Purple', 'Kai Cenat': 'Streamer', 'Looksmaxxing': 'Beauty', 'Delulu': 'Delusion', 'Mogging': 'Dominance', 'Skibidi Toilet': 'Singing Head', 'Ice Spice': 'Munch', 'Amogus': 'Red', 'Sus': 'Suspicious', 'Sussy Baka': 'Foolish', 'Pibby': 'Glitch', 'Glazing': 'Complimenting', 'Negative Rizz': 'Awkward', 'Gigachad': 'Chin', 'Baby Gronk': 'Tight End', 'Livvy Dunne': 'Gymnast', 'Aura': 'Presence',
      'Cooking': 'Let him', 'Edge': 'Closer', 'Gooning': 'Staring', 'Brainrot': 'Decay', 'Goofy': 'Silly', 'Quandale Dingle': 'Nose', 'Cap': 'Lie', 'Fr': 'Real', 'Slaps': 'Good', 'Deadass': 'Serious', 'Pookie': 'Affection', 'Chat': 'Stream', 'Bro': 'Sibling', 'Yeet': 'Throw'
    }
  },
  {
    id: 'celebs',
    name: 'Superstars',
    description: 'Global icons and legends.',
    iconName: 'Star',
    color: 'from-purple-500 to-pink-600',
    words: [
      'Taylor Swift', 'Elon Musk', 'MrBeast', 'Drake', 'Zendaya', 'Tom Cruise', 'Beyonce', 'Kim Kardashian', 'Rihanna', 'Kanye West', 'Billie Eilish', 'LeBron James',
      'The Rock', 'Tom Holland', 'Will Smith', 'Johnny Depp', 'Lady Gaga', 'Adele', 'Justin Bieber', 'Ariana Grande', 'Cristiano Ronaldo', 'Stephen Curry', 'Harry Styles', 'Dua Lipa',
      'Lionel Messi', 'Brad Pitt', 'Leonardo DiCaprio', 'Selena Gomez', 'Doja Cat', 'Travis Scott', 'Post Malone', 'Ed Sheeran', 'Snoop Dogg', 'Gordon Ramsay', 'Joe Rogan', 'Oprah', 'Jackie Chan', 'Angelina Jolie', 'Katy Perry'
    ],
    hints: {
      'Taylor Swift': 'Eras', 'Elon Musk': 'Mars', 'MrBeast': 'Money', 'Drake': 'Owl', 'Zendaya': 'Spider', 'Tom Cruise': 'Mission', 'Beyonce': 'Beehive', 'Kim Kardashian': 'Reality', 'Rihanna': 'Fenty', 'Kanye West': 'Yeezy', 'Billie Eilish': 'Green', 'LeBron James': 'King', 'The Rock': 'Jungle', 'Tom Holland': 'Multiverse', 'Will Smith': 'Bel-Air', 'Johnny Depp': 'Pirate', 'Lady Gaga': 'Monster', 'Adele': 'Rolling', 'Justin Bieber': 'Baby', 'Ariana Grande': 'Ponytail', 'Cristiano Ronaldo': 'Siu', 'Stephen Curry': 'Three', 'Harry Styles': 'Fine', 'Dua Lipa': 'Future',
      'Lionel Messi': 'Goat', 'Brad Pitt': 'Fight Club', 'Leonardo DiCaprio': 'Titanic', 'Selena Gomez': 'Disney', 'Doja Cat': 'Pink', 'Travis Scott': 'Utopia', 'Post Malone': 'Tattoos', 'Ed Sheeran': 'Guitar', 'Snoop Dogg': 'Smoke', 'Gordon Ramsay': 'Chef', 'Joe Rogan': 'Podcast', 'Oprah': 'Talk show', 'Jackie Chan': 'Stunts', 'Angelina Jolie': 'Lara Croft', 'Katy Perry': 'Roar'
    }
  },
  {
    id: 'football',
    name: 'Football Icons',
    description: 'Legends of the beautiful game.',
    iconName: 'Zap',
    color: 'from-green-500 to-emerald-700',
    words: [
      'Messi', 'Ronaldo', 'Pele', 'Maradona', 'Mbappe', 'Neymar', 'Beckham', 'Ronaldinho', 'Haaland', 'Salah', 'Zlatan', 'Bellingham',
      'Kane', 'De Bruyne', 'Lewandowski', 'Modric', 'Vinicius Jr', 'Griezmann', 'Lampard', 'Gerrard', 'Zidane', 'Henry', 'Kaka', 'Buffon',
      'Pirlo', 'Eto\'o', 'Drogba', 'Puyol', 'Xavi', 'Iniesta', 'Casillas', 'Neuer', 'Suarez', 'Aguero', 'Rooney', 'Muller', 'Reus', 'Son', 'Salah'
    ],
    hints: {
      'Messi': 'Argentina', 'Ronaldo': 'Athleticism', 'Pele': 'Legacy', 'Maradona': 'Divine', 'Mbappe': 'Speed', 'Neymar': 'Samba', 'Beckham': 'Curve', 'Ronaldinho': 'Smile', 'Haaland': 'Robot', 'Salah': 'Pharaoh', 'Zlatan': 'Lion', 'Bellingham': 'Madrid', 'Kane': 'Spurs', 'De Bruyne': 'Assist', 'Lewandowski': 'Striker', 'Modric': 'Midfield', 'Vinicius Jr': 'Dribble', 'Griezmann': 'France', 'Lampard': 'Midfielder', 'Gerrard': 'Liverpool', 'Zidane': 'Headbutt', 'Henry': 'Invincible', 'Kaka': 'Milan', 'Buffon': 'Keeper',
      'Pirlo': 'Cool', 'Eto\'o': 'Africa', 'Drogba': 'Chelsea', 'Puyol': 'Wall', 'Xavi': 'Compass', 'Iniesta': 'Ghost', 'Casillas': 'Saint', 'Neuer': 'Sweeper', 'Suarez': 'Bite', 'Aguero': 'City', 'Rooney': 'United', 'Muller': 'Space', 'Reus': 'Loyalty', 'Son': 'Korea'
    }
  },
  {
    id: 'food',
    name: 'Fast Food',
    description: 'Delicious guilty pleasures.',
    iconName: 'Pizza',
    color: 'from-yellow-400 to-orange-600',
    words: [
      'Pizza', 'Sushi', 'Burger', 'Taco', 'Nuggets', 'Fries', 'Donut', 'Hotdog', 'Kebab', 'Waffles', 'Ramen',
      'Ice Cream', 'Pancakes', 'Burrito', 'Pasta', 'Steak', 'Hot Wings', 'Milkshake', 'Croissant', 'Brownie', 'Popcorn', 'Hot Cocoa', 'Sandwich',
      'Dumplings', 'Bagel', 'Poutine', 'Shawarma', 'Gelato', 'Tiramisu', 'Quesadilla', 'Nachos', 'Pretzel', 'Fried Chicken', 'Falafel', 'Hotdog', 'Cheesecake', 'Macaron'
    ],
    hints: {
      'Pizza': 'Dough', 'Sushi': 'Raw', 'Burger': 'Patty', 'Taco': 'Shell', 'Nuggets': 'Chicken', 'Fries': 'Potato', 'Donut': 'Hole', 'Hotdog': 'Bun', 'Kebab': 'Spit', 'Waffles': 'Grid', 'Ramen': 'Broth', 'Ice Cream': 'Cold', 'Pancakes': 'Stack', 'Burrito': 'Wrapped', 'Pasta': 'Italian', 'Steak': 'Beef', 'Hot Wings': 'Spicy', 'Milkshake': 'Straw', 'Croissant': 'French', 'Brownie': 'Chocolate', 'Popcorn': 'Movie', 'Hot Cocoa': 'Marshmallow', 'Sandwich': 'Bread',
      'Dumplings': 'Potsticker', 'Bagel': 'Ring', 'Poutine': 'Cheese Curds', 'Shawarma': 'Middle East', 'Gelato': 'Italian Cold', 'Tiramisu': 'Coffee Cake', 'Quesadilla': 'Cheese Flat', 'Nachos': 'Chips', 'Pretzel': 'Knot', 'Fried Chicken': 'Crispy', 'Falafel': 'Chickpea', 'Cheesecake': 'Creamy', 'Macaron': 'Colorful'
    }
  }
];
