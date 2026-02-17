import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../app_theme.dart';
import '../providers/game_provider.dart';
import '../models/category.dart';
import '../constants.dart';

class CategoriesScreen extends StatelessWidget {
  final VoidCallback onBack;
  final Function(String)? onSelect;

  const CategoriesScreen({super.key, required this.onBack, this.onSelect});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<GameProvider>();

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.all(24.0),
          child: Row(
            children: [
              IconButton(
                icon: const Icon(LucideIcons.arrowLeft),
                onPressed: onBack,
              ),
              const Text(
                'CATEGORIES',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900, letterSpacing: -1),
              ),
            ],
          ),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            itemCount: provider.allCategories.length,
            itemBuilder: (context, index) {
              final category = provider.allCategories[index];
              return _buildCategoryCard(context, category);
            },
          ),
        ),
      ],
    );
  }

  Widget _buildCategoryCard(BuildContext context, Category category) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final color = colorMap[category.color] ?? Colors.indigo;
    final icon = iconMap[category.iconName] ?? LucideIcons.layoutGrid;

    return GestureDetector(
      onTap: () {
        if (onSelect != null) {
          onSelect!(category.id);
        }
      },
      child: Container(
        margin: const EdgeInsets.only(bottom: 16),
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: isDark ? AppTheme.darkCard : Colors.white,
          borderRadius: BorderRadius.circular(24),
          border: Border.all(color: isDark ? Colors.white.withValues(alpha: 0.05) : AppTheme.slate100),
        ),
        child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: color.withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Icon(icon, color: color, size: 24),
          ),
          const SizedBox(width: 20),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  category.name,
                  style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 18),
                ),
                Text(
                  category.description,
                  style: const TextStyle(color: AppTheme.slate500, fontSize: 14),
                ),
              ],
            ),
          ),
          Icon(LucideIcons.chevronRight, color: AppTheme.slate300, size: 20),
        ],
      ),
      ),
    );
  }
}
