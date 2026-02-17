class PlayerStats {
  final int gamesPlayed;
  final int impostorWins;
  final int agentWins;
  final int totalWins;
  final List<String> favoriteCategories;

  PlayerStats({
    required this.gamesPlayed,
    required this.impostorWins,
    required this.agentWins,
    required this.totalWins,
    required this.favoriteCategories,
  });

  factory PlayerStats.fromJson(Map<String, dynamic> json) => PlayerStats(
    gamesPlayed: json['gamesPlayed'] ?? 0,
    impostorWins: json['impostorWins'] ?? 0,
    agentWins: json['agentWins'] ?? 0,
    totalWins: json['totalWins'] ?? 0,
    favoriteCategories: List<String>.from(json['favoriteCategories'] ?? []),
  );

  Map<String, dynamic> toJson() => {
    'gamesPlayed': gamesPlayed,
    'impostorWins': impostorWins,
    'agentWins': agentWins,
    'totalWins': totalWins,
    'favoriteCategories': favoriteCategories,
  };
}
