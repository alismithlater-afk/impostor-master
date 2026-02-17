class Category {
  final String id;
  final String name;
  final String description;
  final String? iconName;
  final String? color;
  final List<String> words;
  final Map<String, String> hints;
  final bool isCustom;

  const Category({
    required this.id,
    required this.name,
    required this.description,
    this.iconName,
    this.color,
    required this.words,
    required this.hints,
    this.isCustom = false,
  });

  factory Category.fromJson(Map<String, dynamic> json) => Category(
    id: json['id'],
    name: json['name'],
    description: json['description'],
    iconName: json['iconName'],
    color: json['color'],
    words: List<String>.from(json['words']),
    hints: Map<String, String>.from(json['hints']),
    isCustom: json['isCustom'] ?? false,
  );

  Map<String, dynamic> toJson() => {
    'id': id,
    'name': name,
    'description': description,
    'iconName': iconName,
    'color': color,
    'words': words,
    'hints': hints,
    'isCustom': isCustom,
  };
}
