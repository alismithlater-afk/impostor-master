import 'dart:async';
import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../app_theme.dart';
import '../providers/game_provider.dart';
import '../models/game_state.dart';
import '../models/player.dart';

class GameFlowScreen extends StatelessWidget {
  const GameFlowScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final gameState = context.watch<GameProvider>().gameState;
    if (gameState == null) return const SizedBox.shrink();

    switch (gameState.status) {
      case GameStatus.reveal:
        return const _RevealView();
      case GameStatus.discussion:
        return const _DiscussionView();
      case GameStatus.finished:
        return const _FinishedView();
      default:
        return const _RevealView();
    }
  }
}

class _RevealView extends StatelessWidget {
  const _RevealView();

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<GameProvider>();
    final state = provider.gameState!;
    final currentPlayer = state.players[state.currentPlayerIndex];
    final isWordPhase = state.revealPhase == RevealPhase.word;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          const SizedBox(height: 40),
          Text(
            'AGENT REVEAL',
            style: TextStyle(color: AppTheme.slate500, fontWeight: FontWeight.w900, letterSpacing: 2, fontSize: 12),
          ),
          const SizedBox(height: 16),
          ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: LinearProgressIndicator(
              value: (state.currentPlayerIndex + (isWordPhase ? 1 : 0.5)) / state.playerCount,
              backgroundColor: isDark ? AppTheme.slate800 : AppTheme.slate200,
              valueColor: const AlwaysStoppedAnimation<Color>(AppTheme.primaryColor),
            ),
          ),
          const Spacer(),
          GestureDetector(
            onTap: provider.toggleRevealPhase,
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.all(40),
              decoration: BoxDecoration(
                color: isDark ? AppTheme.darkCard : Colors.white,
                borderRadius: BorderRadius.circular(40),
                boxShadow: [
                  BoxShadow(
                    color: AppTheme.primaryColor.withValues(alpha: 0.1),
                    blurRadius: 40,
                    offset: const Offset(0, 20),
                  ),
                ],
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 80,
                    height: 80,
                    decoration: BoxDecoration(
                      color: AppTheme.primaryColor.withValues(alpha: 0.1),
                      shape: BoxShape.circle,
                    ),
                    child: Icon(
                      isWordPhase ? LucideIcons.eye : LucideIcons.user,
                      color: AppTheme.primaryColor,
                      size: 40,
                    ),
                  ),
                  const SizedBox(height: 32),
                  Text(
                    isWordPhase ? 'YOUR SECRET WORD' : 'IDENTIFY YOURSELF',
                    style: TextStyle(color: AppTheme.slate500, fontWeight: FontWeight.w900, letterSpacing: 1),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    isWordPhase
                      ? (currentPlayer.role == PlayerRole.impostor ? '???' : state.secretWord)
                      : currentPlayer.name,
                    textAlign: TextAlign.center,
                    style: const TextStyle(fontSize: 40, fontWeight: FontWeight.w900, letterSpacing: -1),
                  ),
                  if (isWordPhase && currentPlayer.role == PlayerRole.impostor) ...[
                    const SizedBox(height: 16),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                      decoration: BoxDecoration(
                        color: Colors.red.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: const Text(
                        'YOU ARE THE IMPOSTOR',
                        style: TextStyle(color: Colors.red, fontWeight: FontWeight.w900, fontSize: 12),
                      ),
                    ),
                  ],
                  const SizedBox(height: 48),
                  Text(
                    isWordPhase ? 'Tap to hide and pass' : 'Tap to reveal secret',
                    style: TextStyle(color: AppTheme.slate400, fontStyle: FontStyle.italic),
                  ),
                ],
              ),
            ),
          ),
          const Spacer(),
          if (isWordPhase)
            SizedBox(
              width: double.infinity,
              height: 64,
              child: ElevatedButton(
                onPressed: provider.nextPlayer,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppTheme.slate900,
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                ),
                child: const Text('CONFIRM & PASS', style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: 1)),
              ),
            ),
          const SizedBox(height: 24),
        ],
      ),
    );
  }
}

class _DiscussionView extends StatefulWidget {
  const _DiscussionView();

  @override
  State<_DiscussionView> createState() => _DiscussionViewState();
}

class _DiscussionViewState extends State<_DiscussionView> {
  late Timer _timer;
  late int _timeLeft;

  @override
  void initState() {
    super.initState();
    final state = context.read<GameProvider>().gameState!;
    _timeLeft = state.timerLength;
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_timeLeft > 0) {
        setState(() => _timeLeft--);
      } else {
        _timer.cancel();
      }
    });
  }

  @override
  void dispose() {
    _timer.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final state = context.watch<GameProvider>().gameState!;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          const SizedBox(height: 40),
          const Text(
            'INTERROGATION PHASE',
            style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: 2, fontSize: 12, color: AppTheme.slate500),
          ),
          const SizedBox(height: 48),
          Container(
            width: 200,
            height: 200,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              border: Border.all(
                color: _timeLeft < 10 ? Colors.red : AppTheme.primaryColor,
                width: 8,
              ),
            ),
            child: Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    '${(_timeLeft ~/ 60)}:${(_timeLeft % 60).toString().padLeft(2, '0')}',
                    style: TextStyle(
                      fontSize: 48,
                      fontWeight: FontWeight.w900,
                      color: _timeLeft < 10 ? Colors.red : (isDark ? Colors.white : AppTheme.slate900),
                    ),
                  ),
                  const Text('REMAINING', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 12, color: AppTheme.slate400)),
                ],
              ),
            ),
          ),
          const SizedBox(height: 48),
          Container(
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: isDark ? AppTheme.darkCard : Colors.white,
              borderRadius: BorderRadius.circular(24),
            ),
            child: Column(
              children: [
                const Icon(LucideIcons.messageSquare, color: AppTheme.primaryColor, size: 32),
                const SizedBox(height: 16),
                const Text(
                  'Starting Player',
                  style: TextStyle(color: AppTheme.slate500, fontWeight: FontWeight.bold),
                ),
                Text(
                  state.players[state.startingPlayerName].name,
                  style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900),
                ),
              ],
            ),
          ),
          const Spacer(),
          SizedBox(
            width: double.infinity,
            height: 64,
            child: ElevatedButton(
              onPressed: () => context.read<GameProvider>().finishGame(),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppTheme.primaryColor,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
              ),
              child: const Text('VOTING TIME', style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: 1)),
            ),
          ),
          const SizedBox(height: 24),
        ],
      ),
    );
  }
}

class _FinishedView extends StatelessWidget {
  const _FinishedView();

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<GameProvider>();
    final state = provider.gameState!;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          const SizedBox(height: 40),
          const Text(
            'MISSION DEBRIEF',
            style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: 2, fontSize: 12, color: AppTheme.slate500),
          ),
          const SizedBox(height: 32),
          Expanded(
            child: Container(
              padding: const EdgeInsets.all(32),
              decoration: BoxDecoration(
                color: isDark ? AppTheme.darkCard : Colors.white,
                borderRadius: BorderRadius.circular(40),
              ),
              child: Column(
                children: [
                  const Icon(LucideIcons.trophy, color: Colors.amber, size: 64),
                  const SizedBox(height: 24),
                  const Text(
                    'Secret Word was:',
                    style: TextStyle(color: AppTheme.slate500, fontWeight: FontWeight.bold),
                  ),
                  Text(
                    state.secretWord,
                    style: const TextStyle(fontSize: 32, fontWeight: FontWeight.w900, color: AppTheme.primaryColor),
                  ),
                  const SizedBox(height: 40),
                  const Align(
                    alignment: Alignment.centerLeft,
                    child: Text(
                      'THE OPERATIVES',
                      style: TextStyle(fontWeight: FontWeight.w900, fontSize: 12, color: AppTheme.slate400),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Expanded(
                    child: ListView.separated(
                      itemCount: state.players.length,
                      separatorBuilder: (_, index) => const SizedBox(height: 12),
                      itemBuilder: (context, index) {
                        final p = state.players[index];
                        final isImpostor = p.role == PlayerRole.impostor;
                        return Container(
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(
                            color: isImpostor ? Colors.red.withValues(alpha: 0.1) : (isDark ? Colors.white.withValues(alpha: 0.05) : AppTheme.slate50),
                            borderRadius: BorderRadius.circular(16),
                            border: isImpostor ? Border.all(color: Colors.red.withValues(alpha: 0.2)) : null,
                          ),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(p.name, style: const TextStyle(fontWeight: FontWeight.bold)),
                              if (isImpostor)
                                const Text('IMPOSTOR', style: TextStyle(color: Colors.red, fontWeight: FontWeight.w900, fontSize: 12)),
                            ],
                          ),
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 32),
          SizedBox(
            width: double.infinity,
            height: 64,
            child: ElevatedButton(
              onPressed: () => provider.quitGame(),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppTheme.primaryColor,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
              ),
              child: const Text('BACK TO BASE', style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: 1)),
            ),
          ),
          const SizedBox(height: 24),
        ],
      ),
    );
  }
}
