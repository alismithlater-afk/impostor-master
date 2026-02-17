import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../app_theme.dart';
import '../providers/game_provider.dart';

class StatisticsScreen extends StatelessWidget {
  const StatisticsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final user = context.watch<GameProvider>().user;
    final stats = user?.stats;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    if (stats == null) return const Center(child: Text('No statistics available.'));

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'STATISTICS',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900, letterSpacing: -1),
          ),
          const SizedBox(height: 32),
          _buildStatGrid(stats),
          const SizedBox(height: 32),
          _buildSectionTitle('WIN RATE'),
          _buildWinRateCard(stats, isDark),
          const SizedBox(height: 32),
          _buildSectionTitle('FAVORITE CATEGORIES'),
          ...stats.favoriteCategories.map((cat) => _buildFavoriteCategory(cat, isDark)),
          if (stats.favoriteCategories.isEmpty)
            const Text('Play more games to see your favorites!', style: TextStyle(color: AppTheme.slate500)),
        ],
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16, left: 4),
      child: Text(
        title,
        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w900, color: AppTheme.slate500, letterSpacing: 1.5),
      ),
    );
  }

  Widget _buildStatGrid(dynamic stats) {
    return GridView.count(
      crossAxisCount: 2,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisSpacing: 16,
      mainAxisSpacing: 16,
      childAspectRatio: 1.5,
      children: [
        _buildStatCard('Games Played', stats.gamesPlayed.toString(), LucideIcons.playCircle, Colors.blue),
        _buildStatCard('Total Wins', stats.totalWins.toString(), LucideIcons.trophy, Colors.amber),
        _buildStatCard('Impostor Wins', stats.impostorWins.toString(), LucideIcons.userX, Colors.red),
        _buildStatCard('Agent Wins', stats.agentWins.toString(), LucideIcons.userCheck, Colors.green),
      ],
    );
  }

  Widget _buildStatCard(String label, String value, IconData icon, Color color) {
    return Builder(
      builder: (context) {
        final isDark = Theme.of(context).brightness == Brightness.dark;
        return Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: isDark ? AppTheme.darkCard : Colors.white,
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Icon(icon, color: color, size: 20),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900)),
                  Text(label, style: const TextStyle(color: AppTheme.slate500, fontSize: 11, fontWeight: FontWeight.bold)),
                ],
              ),
            ],
          ),
        );
      }
    );
  }

  Widget _buildWinRateCard(dynamic stats, bool isDark) {
    final winRate = stats.gamesPlayed > 0 ? (stats.totalWins / stats.gamesPlayed) : 0.0;

    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: isDark ? AppTheme.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text('Overall Performance', style: TextStyle(fontWeight: FontWeight.bold)),
              Text('${(winRate * 100).toStringAsFixed(1)}%', style: const TextStyle(color: AppTheme.primaryColor, fontWeight: FontWeight.w900)),
            ],
          ),
          const SizedBox(height: 16),
          ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: LinearProgressIndicator(
              value: winRate,
              backgroundColor: isDark ? Colors.white.withValues(alpha: 0.05) : AppTheme.slate100,
              valueColor: const AlwaysStoppedAnimation<Color>(AppTheme.primaryColor),
              minHeight: 12,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFavoriteCategory(String category, bool isDark) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
      decoration: BoxDecoration(
        color: isDark ? AppTheme.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          const Icon(LucideIcons.star, color: Colors.amber, size: 16),
          const SizedBox(width: 12),
          Text(category, style: const TextStyle(fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }
}
