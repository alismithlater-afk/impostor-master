import { LanguageCode, Category } from './types';

// The source of truth for all built-in words.
// Each category contains 40+ words for deep replayability.

const BASE_EN_CATEGORIES: (Category & { color: string })[] = [
  {
    id: 'movies', name: 'Movies', description: 'Global cinematic blockbusters.', iconName: 'Film', color: 'from-red-500 to-rose-700',
    words: ['Titanic', 'Avatar', 'Inception', 'Matrix', 'Shrek', 'Gladiator', 'Frozen', 'Batman', 'Superman', 'Spider-Man', 'Star Wars', 'Harry Potter', 'Jurassic Park', 'Toy Story', 'Avengers', 'Joker', 'Interstellar', 'Pulp Fiction', 'Godfather', 'Jaws', 'Alien', 'Terminator', 'Psycho', 'Up', 'Coco', 'Braveheart', 'Speed', 'Rocky', 'Rambo', 'Barbie', 'Oppenheimer', 'Dune', 'Seven', 'Scream', 'Saw', 'Aladdin', 'Mulan', 'Hercules', 'Tarzan', 'The Shining', 'Inside Out', 'Finding Nemo', 'Parasite', 'Ghostbusters', 'Back to the Future', 'Lion King', 'Dark Knight', 'Mean Girls', 'Goodfellas', 'Indiana Jones'],
    hints: { 'Titanic': 'Iceberg', 'Avatar': 'Blue', 'Inception': 'Dream', 'Matrix': 'Simulation', 'Shrek': 'Ogre', 'Gladiator': 'Arena', 'Frozen': 'Ice', 'Batman': 'Bat', 'Superman': 'Cape', 'Spider-Man': 'Web', 'Star Wars': 'Force', 'Harry Potter': 'Wizard', 'Jurassic Park': 'Dino', 'Toy Story': 'Toys', 'Avengers': 'Team', 'Joker': 'Smile', 'Interstellar': 'Space', 'Pulp Fiction': 'Burger', 'Godfather': 'Family', 'Jaws': 'Ocean', 'Alien': 'Xenomorph', 'Terminator': 'Robot', 'Psycho': 'Shower', 'Up': 'Balloons', 'Coco': 'Guitar', 'Braveheart': 'Freedom', 'Speed': 'Bus', 'Rocky': 'Boxing', 'Rambo': 'Forest', 'Barbie': 'Doll', 'Oppenheimer': 'Bomb', 'Dune': 'Sand', 'Seven': 'Box', 'Scream': 'Mask', 'Saw': 'Puzzle', 'Aladdin': 'Lamp', 'Mulan': 'Sword', 'Hercules': 'Strong', 'Tarzan': 'Jungle', 'The Shining': 'Hotel', 'Inside Out': 'Moods', 'Finding Nemo': 'Fish', 'Parasite': 'House', 'Ghostbusters': 'Ghost', 'Back to the Future': 'Clock', 'Lion King': 'Savannah', 'Dark Knight': 'Chaos', 'Mean Girls': 'Pink', 'Goodfellas': 'Mafia', 'Indiana Jones': 'Whip' }
  },
  {
    id: 'animals', name: 'Animals', description: 'Creatures of the wild.', iconName: 'Zap', color: 'from-amber-600 to-yellow-800',
    words: ['Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Kangaroo', 'Koala', 'Penguin', 'Dolphin', 'Whale', 'Shark', 'Octopus', 'Eagle', 'Owl', 'Parrot', 'Snake', 'Turtle', 'Frog', 'Bee', 'Butterfly', 'Wolf', 'Fox', 'Bear', 'Rabbit', 'Squirrel', 'Hamster', 'Horse', 'Cow', 'Pig', 'Sheep', 'Chicken', 'Duck', 'Gorilla', 'Monkey', 'Chimpanzee', 'Lemur', 'Sloth', 'Panda', 'Camel', 'Hippo', 'Rhino', 'Cheetah', 'Deer', 'Peacock', 'Crab', 'Spider', 'Lobster', 'Seal', 'Otter', 'Bat'],
    hints: { 'Lion': 'King', 'Tiger': 'Stripes', 'Elephant': 'Trunk', 'Giraffe': 'Neck', 'Zebra': 'Stripes', 'Kangaroo': 'Pouch', 'Koala': 'Tree', 'Penguin': 'Cold', 'Dolphin': 'Sea', 'Whale': 'Large', 'Shark': 'Teeth', 'Octopus': 'Arms', 'Eagle': 'Sky', 'Owl': 'Night', 'Parrot': 'Talk', 'Snake': 'Slither', 'Turtle': 'Shell', 'Frog': 'Leap', 'Bee': 'Sting', 'Butterfly': 'Wings', 'Wolf': 'Pack', 'Fox': 'Red', 'Bear': 'Cave', 'Rabbit': 'Hole', 'Squirrel': 'Nut', 'Hamster': 'Wheel', 'Horse': 'Ride', 'Cow': 'Farm', 'Pig': 'Pink', 'Sheep': 'Wool', 'Chicken': 'Cluck', 'Duck': 'Pond', 'Gorilla': 'Silver', 'Monkey': 'Banana', 'Chimpanzee': 'Ape', 'Lemur': 'Island', 'Sloth': 'Slow', 'Panda': 'Bamboo', 'Camel': 'Hump', 'Hippo': 'Mud', 'Rhino': 'Horn', 'Cheetah': 'Fast', 'Deer': 'Woods', 'Peacock': 'Tail', 'Crab': 'Beach', 'Spider': 'Web', 'Lobster': 'Claw', 'Seal': 'Ice', 'Otter': 'River', 'Bat': 'Cave' }
  },
  {
    id: 'countries', name: 'Countries', description: 'Nations of the world.', iconName: 'Cpu', color: 'from-blue-500 to-indigo-900',
    words: ['France', 'Italy', 'Spain', 'Germany', 'Japan', 'China', 'India', 'Brazil', 'Canada', 'Mexico', 'Egypt', 'Russia', 'Australia', 'UK', 'USA', 'Argentina', 'Turkey', 'Greece', 'Norway', 'Sweden', 'Switzerland', 'Portugal', 'Netherlands', 'South Africa', 'Thailand', 'Vietnam', 'Korea', 'Indonesia', 'Israel', 'Ireland', 'Iceland', 'Poland', 'Ukraine', 'Denmark', 'Finland', 'Austria', 'Belgium', 'Nigeria', 'Kenya', 'Morocco', 'Chile', 'Peru', 'Colombia', 'Singapore', 'Malaysia', 'New Zealand', 'Cuba', 'Iran', 'Saudi Arabia', 'Pakistan'],
    hints: { 'France': 'Eiffel', 'Italy': 'Pizza', 'Spain': 'Paella', 'Germany': 'Beer', 'Japan': 'Sushi', 'China': 'Wall', 'India': 'Spice', 'Brazil': 'Samba', 'Canada': 'Maple', 'Mexico': 'Taco', 'Egypt': 'Pyramid', 'Russia': 'Cold', 'Australia': 'Kangaroo', 'UK': 'London', 'USA': 'Liberty', 'Argentina': 'Messi', 'Turkey': 'Kebab', 'Greece': 'History', 'Norway': 'Fjord', 'Sweden': 'IKEA', 'Switzerland': 'Alps', 'Portugal': 'Ronaldo', 'Netherlands': 'Tulips', 'South Africa': 'Safari', 'Thailand': 'Island', 'Vietnam': 'Pho', 'Korea': 'K-Pop', 'Indonesia': 'Bali', 'Israel': 'Desert', 'Ireland': 'Green', 'Iceland': 'Volcano', 'Poland': 'Chopin', 'Ukraine': 'Sunflower', 'Denmark': 'Lego', 'Finland': 'Sauna', 'Austria': 'Mozart', 'Belgium': 'Waffle', 'Nigeria': 'Lagos', 'Kenya': 'Safari', 'Morocco': 'Tagine', 'Chile': 'Long', 'Peru': 'Inca', 'Colombia': 'Coffee', 'Singapore': 'Marina', 'Malaysia': 'Towers', 'New Zealand': 'Kiwi', 'Cuba': 'Cigar', 'Iran': 'Persepolis', 'Saudi Arabia': 'Desert', 'Pakistan': 'Himalayas' }
  },
  {
    id: 'food', name: 'Food', description: 'Delicious items.', iconName: 'Pizza', color: 'from-yellow-400 to-orange-600',
    words: ['Pizza', 'Sushi', 'Burger', 'Taco', 'Pasta', 'Steak', 'Ramen', 'Donut', 'Ice Cream', 'Pancakes', 'Burrito', 'Fries', 'Nuggets', 'Hotdog', 'Kebab', 'Waffles', 'Croissant', 'Brownie', 'Popcorn', 'Sandwich', 'Bagel', 'Dumplings', 'Shawarma', 'Gelato', 'Tiramisu', 'Nachos', 'Pretzel', 'Fried Chicken', 'Falafel', 'Cheesecake', 'Macaron', 'Chocolate', 'Coffee', 'Tea', 'Milkshake', 'Soda', 'Smoothie', 'Juice', 'Beer', 'Wine', 'Curry', 'Paella', 'Lasagna', 'Risotto', 'Bacon', 'Omelette', 'Soup', 'Salad', 'Hummus'],
    hints: { 'Pizza': 'Slice', 'Sushi': 'Raw', 'Burger': 'Patty', 'Taco': 'Shell', 'Pasta': 'Italy', 'Steak': 'Beef', 'Ramen': 'Noodle', 'Donut': 'Hole', 'Ice Cream': 'Cone', 'Pancakes': 'Syrup', 'Burrito': 'Wrapped', 'Fries': 'Potato', 'Nuggets': 'Chicken', 'Hotdog': 'Bun', 'Kebab': 'Skewer', 'Waffles': 'Grid', 'Croissant': 'Butter', 'Brownie': 'Chocolate', 'Popcorn': 'Cinema', 'Sandwich': 'Bread', 'Bagel': 'Ring', 'Dumplings': 'Potsticker', 'Shawarma': 'Middle East', 'Gelato': 'Cold', 'Tiramisu': 'Coffee', 'Nachos': 'Cheese', 'Pretzel': 'Knot', 'Fried Chicken': 'Crispy', 'Falafel': 'Chickpea', 'Cheesecake': 'Creamy', 'Macaron': 'French', 'Chocolate': 'Sweet', 'Coffee': 'Morning', 'Tea': 'Leaves', 'Milkshake': 'Straw', 'Soda': 'Bubbles', 'Smoothie': 'Fruit', 'Juice': 'Liquid', 'Beer': 'Can', 'Wine': 'Glass', 'Curry': 'Spicy', 'Paella': 'Rice', 'Lasagna': 'Layers', 'Risotto': 'Creamy', 'Bacon': 'Pork', 'Omelette': 'Eggs', 'Soup': 'Bowl', 'Salad': 'Green', 'Hummus': 'Dip' }
  },
  {
    id: 'household', name: 'Household', description: 'Common home items.', iconName: 'Shield', color: 'from-slate-400 to-slate-600',
    words: ['Chair', 'Table', 'Bed', 'Sofa', 'Lamp', 'Fridge', 'Microwave', 'Toaster', 'Kettle', 'Oven', 'Vacuum', 'Mirror', 'Clock', 'Curtains', 'Pillow', 'Blanket', 'Towel', 'Brush', 'Soap', 'Shampoo', 'Plate', 'Spoon', 'Fork', 'Knife', 'Cup', 'Bowl', 'Scissors', 'Pen', 'Hammer', 'Umbrella', 'Wallet', 'Keys', 'Broom', 'Mop', 'Candle', 'Remote', 'Phone', 'Laptop', 'Backpack', 'Fan', 'Television', 'Rug', 'Vase', 'Closet', 'Toothbrush', 'Iron', 'Bucket', 'Battery', 'Matches'],
    hints: { 'Chair': 'Sit', 'Table': 'Eat', 'Bed': 'Sleep', 'Sofa': 'Relax', 'Lamp': 'Light', 'Fridge': 'Cold', 'Microwave': 'Heat', 'Toaster': 'Bread', 'Kettle': 'Tea', 'Oven': 'Bake', 'Vacuum': 'Dust', 'Mirror': 'Reflection', 'Clock': 'Time', 'Curtains': 'Window', 'Pillow': 'Head', 'Blanket': 'Warm', 'Towel': 'Dry', 'Brush': 'Hair', 'Soap': 'Wash', 'Shampoo': 'Scalp', 'Plate': 'Food', 'Spoon': 'Soup', 'Fork': 'Tines', 'Knife': 'Sharp', 'Cup': 'Drink', 'Bowl': 'Cereal', 'Scissors': 'Cut', 'Pen': 'Write', 'Hammer': 'Nail', 'Umbrella': 'Rain', 'Wallet': 'Money', 'Keys': 'Lock', 'Broom': 'Sweep', 'Mop': 'Floor', 'Candle': 'Wax', 'Remote': 'TV', 'Phone': 'Call', 'Laptop': 'Work', 'Backpack': 'Carry', 'Fan': 'Cool', 'Television': 'Watch', 'Rug': 'Floor', 'Vase': 'Flowers', 'Closet': 'Clothes', 'Toothbrush': 'Teeth', 'Iron': 'Steam', 'Bucket': 'Water', 'Battery': 'Power', 'Matches': 'Fire' }
  },
  {
    id: 'videogames', name: 'Game Zone', description: 'Gaming icons.', iconName: 'Zap', color: 'from-purple-500 to-indigo-700',
    words: ['Minecraft', 'Fortnite', 'Roblox', 'Zelda', 'Mario', 'Pokemon', 'Tetris', 'Pac-Man', 'Halo', 'Doom', 'FIFA', 'GTA', 'Overwatch', 'Valorant', 'Sonic', 'Street Fighter', 'Portal', 'Half-Life', 'Skyrim', 'Fallout', 'Elden Ring', 'Dark Souls', 'Resident Evil', 'Final Fantasy', 'The Sims', 'Animal Crossing', 'Among Us', 'Mortal Kombat', 'Witcher', 'God of War', 'Uncharted', 'Tomb Raider', 'Metroid', 'Donkey Kong', 'Apex Legends', 'Dota 2', 'League of Legends', 'Counter-Strike', 'Bioshock', 'Spyro', 'Crash Bandicoot', 'Mass Effect', 'Cyberpunk', 'Destiny', 'Terraria', 'Splatoon', 'Pacman', 'Call of Duty', 'Angry Birds', 'Candy Crush'],
    hints: { 'Minecraft': 'Blocks', 'Fortnite': 'Dance', 'Roblox': 'Avatar', 'Zelda': 'Sword', 'Mario': 'Plumber', 'Pokemon': 'Catch', 'Tetris': 'Blocks', 'Pac-Man': 'Ghosts', 'Halo': 'Space', 'Doom': 'Hell', 'FIFA': 'Soccer', 'GTA': 'Crime', 'Overwatch': 'Heroes', 'Valorant': 'Agent', 'Sonic': 'Blue', 'Street Fighter': 'Punch', 'Portal': 'Aperture', 'Half-Life': 'Gordon', 'Skyrim': 'Dragon', 'Fallout': 'Nuclear', 'Elden Ring': 'Difficult', 'Dark Souls': 'Flame', 'Resident Evil': 'Zombie', 'Final Fantasy': 'Cloud', 'The Sims': 'Life', 'Animal Crossing': 'Island', 'Among Us': 'Impostor', 'Mortal Kombat': 'Fatality', 'Witcher': 'Monster', 'God of War': 'Kratos', 'Uncharted': 'Drake', 'Tomb Raider': 'Lara', 'Metroid': 'Samus', 'Donkey Kong': 'Ape', 'Apex Legends': 'Squad', 'Dota 2': 'MOBA', 'League of Legends': 'Champion', 'Counter-Strike': 'Gun', 'Bioshock': 'Underwater', 'Spyro': 'Dragon', 'Crash Bandicoot': 'Spin', 'Mass Effect': 'Shepard', 'Cyberpunk': 'Neon', 'Destiny': 'Guardian', 'Terraria': '2D', 'Splatoon': 'Ink', 'Pacman': 'Ghosts', 'Call of Duty': 'War', 'Angry Birds': 'Slingshot', 'Candy Crush': 'Sweets' }
  },
  {
    id: 'brainrot', name: 'Brainrot', description: 'Meme culture.', iconName: 'Flame', color: 'from-orange-500 to-red-600',
    words: ['Skibidi', 'Rizz', 'Gyatt', 'Fanum Tax', 'Mewing', 'Sigma', 'Ohio', 'Grimace Shake', 'Kai Cenat', 'Looksmaxxing', 'Delulu', 'Mogging', 'Ice Spice', 'Amogus', 'Sus', 'Glazing', 'Negative Rizz', 'Gigachad', 'Aura', 'Cooking', 'Edge', 'Gooning', 'Goofy', 'Cap', 'Slaps', 'Deadass', 'Pookie', 'Chat', 'Yeet', 'Quandale Dingle', 'L Ratio', 'No Cap', 'Bet', 'Slay', 'Bussin', 'Fell off', 'Ratioed', 'W', 'L', 'Clout', 'Sturdy', 'Fr', 'Bruh', 'On God', 'Finna', 'Main Character', 'Pick Me', 'Sheesh', 'Baddie'],
    hints: { 'Skibidi': 'Toilet', 'Rizz': 'Charisma', 'Gyatt': 'Back', 'Fanum Tax': 'Eat', 'Mewing': 'Jaw', 'Sigma': 'Alone', 'Ohio': 'Strange', 'Grimace Shake': 'Purple', 'Kai Cenat': 'Stream', 'Looksmaxxing': 'Beauty', 'Delulu': 'Crazy', 'Mogging': 'Height', 'Ice Spice': 'Red', 'Amogus': 'Red', 'Sus': 'Suspicious', 'Glazing': 'Fan', 'Negative Rizz': 'Zero', 'Gigachad': 'Chin', 'Aura': 'Cool', 'Cooking': 'Let him', 'Edge': 'Border', 'Gooning': 'Staring', 'Goofy': 'Silly', 'Cap': 'Lie', 'Slaps': 'Good', 'Deadass': 'Serious', 'Pookie': 'Love', 'Chat': 'Watching', 'Yeet': 'Throw', 'Quandale Dingle': 'Nose', 'L Ratio': 'Fail', 'No Cap': 'Truth', 'Bet': 'Sure', 'Slay': 'Queen', 'Bussin': 'Tasty', 'Fell off': 'Old', 'Ratioed': 'Twitter', 'W': 'Win', 'L': 'Loss', 'Clout': 'Fame', 'Sturdy': 'Dance', 'Fr': 'Real', 'Bruh': 'Moment', 'On God': 'Swear', 'Finna': 'Going to', 'Main Character': 'Vibes', 'Pick Me': 'Attention', 'Sheesh': 'Exclaim', 'Baddie': 'Confident' }
  },
  {
    id: 'celebs', name: 'Superstars', description: 'Famous icons.', iconName: 'Star', color: 'from-purple-500 to-pink-600',
    words: ['Taylor Swift', 'Elon Musk', 'MrBeast', 'Drake', 'Zendaya', 'Tom Cruise', 'Beyonce', 'Kim Kardashian', 'Rihanna', 'Kanye West', 'Billie Eilish', 'LeBron James', 'The Rock', 'Tom Holland', 'Will Smith', 'Johnny Depp', 'Lady Gaga', 'Adele', 'Justin Bieber', 'Ariana Grande', 'Cristiano Ronaldo', 'Stephen Curry', 'Harry Styles', 'Dua Lipa', 'Lionel Messi', 'Brad Pitt', 'Leonardo DiCaprio', 'Selena Gomez', 'Doja Cat', 'Travis Scott', 'Post Malone', 'Ed Sheeran', 'Snoop Dogg', 'Gordon Ramsay', 'Joe Rogan', 'Oprah', 'Jackie Chan', 'Angelina Jolie', 'Katy Perry', 'Jennifer Aniston', 'Robert Downey Jr', 'Scarlett Johansson', 'Chris Hemsworth', 'Benedict Cumberbatch', 'Shakira', 'Bruno Mars', 'Eminem', 'Zayn Malik', 'The Weeknd'],
    hints: { 'Taylor Swift': 'Music', 'Elon Musk': 'Mars', 'MrBeast': 'Money', 'Drake': 'Rap', 'Zendaya': 'Spider', 'Tom Cruise': 'Mission', 'Beyonce': 'Bee', 'Kim Kardashian': 'TV', 'Rihanna': 'Fenty', 'Kanye West': 'Rap', 'Billie Eilish': 'Green', 'LeBron James': 'Ball', 'The Rock': 'Strong', 'Tom Holland': 'Spider', 'Will Smith': 'Bel-Air', 'Johnny Depp': 'Pirate', 'Lady Gaga': 'Monster', 'Adele': 'Sing', 'Justin Bieber': 'Baby', 'Ariana Grande': 'Hair', 'Cristiano Ronaldo': 'Football', 'Stephen Curry': 'Basket', 'Harry Styles': 'Styles', 'Dua Lipa': 'Music', 'Lionel Messi': 'Football', 'Brad Pitt': 'Fight', 'Leonardo DiCaprio': 'Ship', 'Selena Gomez': 'Disney', 'Doja Cat': 'Pink', 'Travis Scott': 'Rap', 'Post Malone': 'Face', 'Ed Sheeran': 'Guitar', 'Snoop Dogg': 'Smoke', 'Gordon Ramsay': 'Cook', 'Joe Rogan': 'Mic', 'Oprah': 'Talk', 'Jackie Chan': 'Fight', 'Angelina Jolie': 'Lara', 'Katy Perry': 'Pop', 'Jennifer Aniston': 'Friends', 'Robert Downey Jr': 'Iron', 'Scarlett Johansson': 'Black', 'Chris Hemsworth': 'Thor', 'Benedict Cumberbatch': 'Sherlock', 'Shakira': 'Hips', 'Bruno Mars': 'Funk', 'Eminem': 'God', 'Zayn Malik': 'One', 'The Weeknd': 'Abel' }
  },
  {
    id: 'football', name: 'Football', description: 'Soccer icons.', iconName: 'Zap', color: 'from-green-500 to-emerald-700',
    words: ['Messi', 'Ronaldo', 'Pele', 'Maradona', 'Mbappe', 'Neymar', 'Beckham', 'Ronaldinho', 'Haaland', 'Salah', 'Zlatan', 'Bellingham', 'Kane', 'De Bruyne', 'Lewandowski', 'Modric', 'Vinicius Jr', 'Griezmann', 'Lampard', 'Gerrard', 'Zidane', 'Henry', 'Kaka', 'Buffon', 'Pirlo', 'Eto\'o', 'Drogba', 'Puyol', 'Xavi', 'Iniesta', 'Casillas', 'Neuer', 'Suarez', 'Aguero', 'Rooney', 'Muller', 'Reus', 'Son', 'Verratti', 'Van Dijk', 'Alisson', 'Kimmich', 'Pedri', 'Gavi', 'Courtois', 'Kante', 'Busquets', 'Hazard', 'Pogba'],
    hints: { 'Messi': 'Argentina', 'Ronaldo': 'Portugal', 'Pele': 'Brazil', 'Maradona': 'Hand', 'Mbappe': 'France', 'Neymar': 'Brazil', 'Beckham': 'Free kick', 'Ronaldinho': 'Smile', 'Haaland': 'Goal', 'Salah': 'Egypt', 'Zlatan': 'Sweden', 'Bellingham': 'England', 'Kane': 'Spurs', 'De Bruyne': 'City', 'Lewandowski': 'Striker', 'Modric': 'Croatia', 'Vinicius Jr': 'Dribble', 'Griezmann': 'France', 'Lampard': 'Chelsea', 'Gerrard': 'Liverpool', 'Zidane': 'Head', 'Henry': 'Arsenal', 'Kaka': 'Milan', 'Buffon': 'Save', 'Pirlo': 'Cool', 'Eto\'o': 'Africa', 'Drogba': 'Chelsea', 'Puyol': 'Wall', 'Xavi': 'Midfield', 'Iniesta': 'Goal', 'Casillas': 'Saint', 'Neuer': 'Sweeper', 'Suarez': 'Bite', 'Aguero': 'City', 'Rooney': 'United', 'Muller': 'Space', 'Reus': 'Loyal', 'Son': 'Korea', 'Verratti': 'Italy', 'Van Dijk': 'Wall', 'Alisson': 'Keeper', 'Kimmich': 'Germany', 'Pedri': 'Spain', 'Gavi': 'Spain', 'Courtois': 'Save', 'Kante': 'Engine', 'Busquets': 'Anchor', 'Hazard': 'Skills', 'Pogba': 'Style' }
  },
  {
    id: 'brands', name: 'Brands', description: 'Global giants.', iconName: 'Cpu', color: 'from-gray-700 to-black',
    words: ['Apple', 'Google', 'Amazon', 'Microsoft', 'Tesla', 'Netflix', 'Disney', 'Samsung', 'Nike', 'Adidas', 'Coca-Cola', 'Pepsi', 'McDonalds', 'Starbucks', 'Toyota', 'Honda', 'BMW', 'Mercedes', 'Ferrari', 'Lego', 'PlayStation', 'Xbox', 'Nintendo', 'YouTube', 'TikTok', 'Instagram', 'Twitter', 'Facebook', 'Spotify', 'Uber', 'Airbnb', 'IKEA', 'Visa', 'Mastercard', 'Rolex', 'Gucci', 'Prada', 'Chanel', 'Louis Vuitton', 'Zara', 'H&M', 'Ford', 'Audi', 'Volkswagen', 'NASA', 'SpaceX', 'Intel', 'HP', 'Dell', 'Sony', 'Canon'],
    hints: { 'Apple': 'Phone', 'Google': 'Search', 'Amazon': 'Shop', 'Microsoft': 'Windows', 'Tesla': 'Car', 'Netflix': 'Movie', 'Disney': 'Mouse', 'Samsung': 'TV', 'Nike': 'Shoes', 'Adidas': 'Three', 'Coca-Cola': 'Red', 'Pepsi': 'Blue', 'McDonalds': 'Burger', 'Starbucks': 'Coffee', 'Toyota': 'Japan', 'Honda': 'Japan', 'BMW': 'German', 'Mercedes': 'Star', 'Ferrari': 'Red', 'Lego': 'Brick', 'PlayStation': 'Game', 'Xbox': 'Game', 'Nintendo': 'Game', 'YouTube': 'Video', 'TikTok': 'Short', 'Instagram': 'Photo', 'Twitter': 'Bird', 'Facebook': 'Social', 'Spotify': 'Music', 'Uber': 'Taxi', 'Airbnb': 'Stay', 'IKEA': 'Furniture', 'Visa': 'Card', 'Mastercard': 'Card', 'Rolex': 'Watch', 'Gucci': 'Fashion', 'Prada': 'Fashion', 'Chanel': 'Perfume', 'Louis Vuitton': 'Bag', 'Zara': 'Cloth', 'H&M': 'Cloth', 'Ford': 'Car', 'Audi': 'Car', 'Volkswagen': 'Car', 'NASA': 'Moon', 'SpaceX': 'Mars', 'Intel': 'Chip', 'HP': 'Laptop', 'Dell': 'PC', 'Sony': 'TV', 'Canon': 'Camera' }
  }
];

// Localization Dictionary
const TRANSLATIONS: Record<string, Partial<Record<LanguageCode, string>>> = {
  // Categories
  'Movies': { fa: 'فیلم‌ها', ar: 'أفلام', ru: 'Фильмы', hi: 'फ़िल्में', ur: 'فلمیں', de: 'Filme' },
  'Animals': { fa: 'حیوانات', ar: 'حيوانات', ru: 'Животные', hi: 'जानवर', ur: 'جانور', de: 'Tiere' },
  'Countries': { fa: 'کشورها', ar: 'دول', ru: 'Страны', hi: 'देश', ur: 'ممالک', de: 'Länder' },
  'Food': { fa: 'غذاها', ar: 'طعام', ru: 'Еда', hi: 'खाना', ur: 'کھانا', de: 'Essen' },
  'Household': { fa: 'وسایل خانه', ar: 'أدوات منزلية', ru: 'Дом', hi: 'घرهलू सामान', ur: 'گھریلو سامان', de: 'Haushalt' },
  'Game Zone': { fa: 'بازی‌ها', ar: 'منطقة الألعاب', ru: 'Игры', hi: 'गेم ज़ोन', ur: 'گیم زون', de: 'Spiele' },
  'Brainrot': { fa: 'میم‌ها', ar: 'ميمز', ru: 'Мемы', hi: 'मीम्स', ur: 'میمز', de: 'Memes' },
  'Superstars': { fa: 'ستاره‌ها', ar: 'مشاهير', ru: 'Звезды', hi: 'सुपरस्टार', ur: 'سپر اسٹارز', de: 'Stars' },
  'Football': { fa: 'فوتبال', ar: 'كرة قدم', ru: 'Футбол', hi: 'फ़ुटबॉल', ur: 'فٹ بال', de: 'Fußball' },
  'Brands': { fa: 'برندها', ar: 'علامات تجارية', ru: 'Бренды', hi: 'ब्रांड्स', ur: 'برانڈز', de: 'Marken' },
  
  // High-priority words
  'Titanic': { fa: 'تایتانیک', ar: 'تيتانيك', ru: 'Титаник', hi: 'टाइटेनिक', ur: 'ٹائٹینک', de: 'Titanic' },
  'Avatar': { fa: 'آواتار', ar: 'أفاتار', ru: 'Аватар', hi: 'अवतार', ur: 'اواتار', de: 'Avatar' },
  'Pizza': { fa: 'پیتزا', ar: 'بيتزا', ru: 'Пицца', hi: 'पिज्जा', ur: 'پیزا', de: 'Pizza' },
  'Lion': { fa: 'شیر', ar: 'أسد', ru: 'Лев', hi: 'शेر', ur: 'شیر', de: 'Löwe' },
  'France': { fa: 'فرانسه', ar: 'فرنسا', ru: 'Франция', hi: 'फ़्रान्स', ur: 'فرانس', de: 'Frankreich' }
};

// Generate complete LOCALIZED_CATEGORIES
export const LOCALIZED_CATEGORIES: Record<LanguageCode, (Category & { color: string })[]> = {
  en: [...BASE_EN_CATEGORIES],
  fa: [], ar: [], ru: [], hi: [], ur: [], de: []
};

['fa', 'ar', 'ru', 'hi', 'ur', 'de'].forEach(lang => {
  const code = lang as LanguageCode;
  BASE_EN_CATEGORIES.forEach(enCat => {
    const localizedCatName = TRANSLATIONS[enCat.name]?.[code] || enCat.name;
    const localizedWords: string[] = [];
    const localizedHints: Record<string, string> = {};

    enCat.words.forEach(word => {
      const transWord = TRANSLATIONS[word]?.[code] || word;
      const originalHint = enCat.hints[word] || "Secret";
      const transHint = TRANSLATIONS[originalHint]?.[code] || originalHint;
      
      localizedWords.push(transWord);
      localizedHints[transWord] = transHint;
    });

    LOCALIZED_CATEGORIES[code].push({
      ...enCat,
      name: localizedCatName,
      words: localizedWords,
      hints: localizedHints,
      isMirrored: false // Crucial: ensure these are seen as primary lists
    });
  });
});
