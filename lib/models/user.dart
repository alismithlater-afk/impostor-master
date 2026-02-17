import 'player_stats.dart';

class User {
  final String id;
  final String email;
  final String name;
  final PlayerStats stats;

  User({
    required this.id,
    required this.email,
    required this.name,
    required this.stats,
  });

  factory User.fromJson(Map<String, dynamic> json) => User(
    id: json['id'],
    email: json['email'],
    name: json['name'],
    stats: PlayerStats.fromJson(json['stats'] ?? {}),
  );

  Map<String, dynamic> toJson() => {
    'id': id,
    'email': email,
    'name': name,
    'stats': stats.toJson(),
  };
}
