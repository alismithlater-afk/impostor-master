import 'player.dart';
import 'category.dart';

enum GameStatus { lobby, reveal, discussion, finished }
enum RevealPhase { role, word }

class GameState {
  final String id;
  final int playerCount;
  final int impostorCount;
  final List<Player> players;
  final Category category;
  final String secretWord;
  final int startingPlayerName; // Actually index of starting player in discussion
  final DateTime createdAt;
  GameStatus status;
  RevealPhase revealPhase;
  int currentPlayerIndex;
  int timerLength;

  GameState({
    required this.id,
    required this.playerCount,
    required this.impostorCount,
    required this.players,
    required this.category,
    required this.secretWord,
    required this.startingPlayerName,
    required this.createdAt,
    this.status = GameStatus.reveal,
    this.revealPhase = RevealPhase.role,
    this.currentPlayerIndex = 0,
    this.timerLength = 60,
  });

  factory GameState.fromJson(Map<String, dynamic> json) => GameState(
    id: json['id'],
    playerCount: json['playerCount'],
    impostorCount: json['impostorCount'],
    players: (json['players'] as List).map((p) => Player.fromJson(p)).toList(),
    category: Category.fromJson(json['category']),
    secretWord: json['secretWord'],
    startingPlayerName: json['startingPlayerName'],
    createdAt: DateTime.parse(json['createdAt']),
    status: GameStatus.values.byName(json['status']),
    revealPhase: RevealPhase.values.byName(json['revealPhase']),
    currentPlayerIndex: json['currentPlayerIndex'],
    timerLength: json['timerLength'] ?? 60,
  );

  Map<String, dynamic> toJson() => {
    'id': id,
    'playerCount': playerCount,
    'impostorCount': impostorCount,
    'players': players.map((p) => p.toJson()).toList(),
    'category': category.toJson(),
    'secretWord': secretWord,
    'startingPlayerName': startingPlayerName,
    'createdAt': createdAt.toIso8601String(),
    'status': status.name,
    'revealPhase': revealPhase.name,
    'currentPlayerIndex': currentPlayerIndex,
    'timerLength': timerLength,
  };
}
