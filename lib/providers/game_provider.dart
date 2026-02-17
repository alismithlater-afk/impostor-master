import 'dart:convert';
import 'dart:math';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/category.dart';
import '../models/player.dart';
import '../models/game_state.dart';
import '../models/settings.dart';
import '../models/user.dart';
import '../models/player_stats.dart';
import '../constants.dart';

class GameProvider with ChangeNotifier {
  User? _user;
  GameState? _gameState;
  Settings _settings = Settings();
  List<Category> _customCategories = [];
  bool _authLoading = true;

  User? get user => _user;
  GameState? get gameState => _gameState;
  Settings get settings => _settings;
  bool get authLoading => _authLoading;
  bool get isAuthenticated => _user != null;

  List<Category> get allCategories => [...initialCategories, ..._customCategories];

  GameProvider() {
    _loadData();
  }

  Future<void> _loadData() async {
    final prefs = await SharedPreferences.getInstance();

    // Load Settings
    final settingsJson = prefs.getString('settings');
    if (settingsJson != null) {
      _settings = Settings.fromJson(jsonDecode(settingsJson));
    }

    // Load User
    final userJson = prefs.getString('user');
    if (userJson != null) {
      _user = User.fromJson(jsonDecode(userJson));
    }

    // Load Custom Categories
    final categoriesJson = prefs.getString('custom_categories');
    if (categoriesJson != null) {
      final List decoded = jsonDecode(categoriesJson);
      _customCategories = decoded.map((item) => Category.fromJson(item)).toList();
    }

    // Load Game State
    final gameJson = prefs.getString('game_state');
    if (gameJson != null) {
      _gameState = GameState.fromJson(jsonDecode(gameJson));
    }

    _authLoading = false;
    notifyListeners();
  }

  Future<void> _saveData() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('settings', jsonEncode(_settings.toJson()));
    if (_user != null) {
      await prefs.setString('user', jsonEncode(_user!.toJson()));
    } else {
      await prefs.remove('user');
    }
    await prefs.setString('custom_categories', jsonEncode(_customCategories.map((e) => e.toJson()).toList()));
    if (_gameState != null) {
      await prefs.setString('game_state', jsonEncode(_gameState!.toJson()));
    } else {
      await prefs.remove('game_state');
    }
  }

  Future<Map<String, dynamic>> login(String email, String password) async {
    await Future.delayed(const Duration(seconds: 1)); // Simulate network

    // Simple mock auth
    _user = User(
      id: 'user_1',
      email: email,
      name: email.split('@')[0],
      stats: PlayerStats(
        gamesPlayed: 12,
        impostorWins: 3,
        agentWins: 7,
        totalWins: 10,
        favoriteCategories: ['Travel & Places', 'Animals'],
      ),
    );

    await _saveData();
    notifyListeners();
    return {'success': true};
  }

  Future<Map<String, dynamic>> signup(String name, String email, String password) async {
    await Future.delayed(const Duration(seconds: 1));
    _user = User(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      email: email,
      name: name,
      stats: PlayerStats(
        gamesPlayed: 0,
        impostorWins: 0,
        agentWins: 0,
        totalWins: 0,
        favoriteCategories: [],
      ),
    );
    await _saveData();
    notifyListeners();
    return {'success': true};
  }

  void logout() {
    _user = null;
    _gameState = null;
    _saveData();
    notifyListeners();
  }

  void updateSettings(Settings newSettings) {
    _settings = newSettings;
    _saveData();
    notifyListeners();
  }

  void startNewGame({
    required int playerCount,
    required int impostorCount,
    required Category category,
    required int timerLength,
  }) {
    final random = Random();
    final players = List.generate(playerCount, (i) {
      return Player(
        id: 'p_$i',
        name: 'Player ${i + 1}',
        index: i,
        role: PlayerRole.normal,
      );
    });

    // Assign Impostors
    var impostorsAssigned = 0;
    while (impostorsAssigned < impostorCount) {
      final idx = random.nextInt(playerCount);
      if (players[idx].role == PlayerRole.normal) {
        players[idx] = Player(
          id: players[idx].id,
          name: players[idx].name,
          index: players[idx].index,
          role: PlayerRole.impostor,
        );
        impostorsAssigned++;
      }
    }

    final secretWord = category.words[random.nextInt(category.words.length)];
    final startingPlayerIndex = random.nextInt(playerCount);

    _gameState = GameState(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      playerCount: playerCount,
      impostorCount: impostorCount,
      players: players,
      category: category,
      secretWord: secretWord,
      startingPlayerName: startingPlayerIndex,
      createdAt: DateTime.now(),
      timerLength: timerLength,
    );

    _saveData();
    notifyListeners();
  }

  void nextPlayer() {
    if (_gameState == null) return;

    if (_gameState!.currentPlayerIndex < _gameState!.playerCount - 1) {
      _gameState!.currentPlayerIndex++;
      _gameState!.revealPhase = RevealPhase.role;
    } else {
      _gameState!.status = GameStatus.discussion;
    }

    _saveData();
    notifyListeners();
  }

  void toggleRevealPhase() {
    if (_gameState == null) return;
    _gameState!.revealPhase = _gameState!.revealPhase == RevealPhase.role ? RevealPhase.word : RevealPhase.role;
    if (_gameState!.revealPhase == RevealPhase.word) {
      _gameState!.players[_gameState!.currentPlayerIndex].hasViewed = true;
    }
    notifyListeners();
  }

  void finishGame() {
    if (_gameState == null) return;
    _gameState!.status = GameStatus.finished;

    // Update stats
    if (_user != null) {
      final updatedStats = PlayerStats(
        gamesPlayed: _user!.stats.gamesPlayed + 1,
        impostorWins: _user!.stats.impostorWins, // This should be based on actual game result
        agentWins: _user!.stats.agentWins,
        totalWins: _user!.stats.totalWins,
        favoriteCategories: _user!.stats.favoriteCategories,
      );
      _user = User(id: _user!.id, email: _user!.email, name: _user!.name, stats: updatedStats);
    }

    _saveData();
    notifyListeners();
  }

  void quitGame() {
    _gameState = null;
    _saveData();
    notifyListeners();
  }

  void addCustomCategory(Category category) {
    _customCategories.add(category);
    _saveData();
    notifyListeners();
  }
}
