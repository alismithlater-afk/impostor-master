enum PlayerRole { normal, impostor }

class Player {
  final String id;
  final String name;
  final int index;
  final PlayerRole role;
  bool hasViewed;

  Player({
    required this.id,
    required this.name,
    required this.index,
    required this.role,
    this.hasViewed = false,
  });

  factory Player.fromJson(Map<String, dynamic> json) => Player(
    id: json['id'],
    name: json['name'],
    index: json['index'],
    role: PlayerRole.values.byName(json['role']),
    hasViewed: json['hasViewed'] ?? false,
  );

  Map<String, dynamic> toJson() => {
    'id': id,
    'name': name,
    'index': index,
    'role': role.name,
    'hasViewed': hasViewed,
  };
}
