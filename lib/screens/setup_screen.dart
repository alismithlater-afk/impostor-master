import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../app_theme.dart';
import '../providers/game_provider.dart';
import '../models/category.dart';

class SetupScreen extends StatefulWidget {
  final String? initialCategoryId;
  final VoidCallback onCancel;

  const SetupScreen({super.key, this.initialCategoryId, required this.onCancel});

  @override
  State<SetupScreen> createState() => _SetupScreenState();
}

class _SetupScreenState extends State<SetupScreen> {
  late int _playerCount;
  late int _impostorCount;
  late int _timerLength;
  Category? _selectedCategory;

  @override
  void initState() {
    super.initState();
    _playerCount = 4;
    _impostorCount = 1;
    _timerLength = 60;

    final provider = context.read<GameProvider>();
    if (widget.initialCategoryId != null) {
      _selectedCategory = provider.allCategories.firstWhere(
        (c) => c.id == widget.initialCategoryId,
        orElse: () => provider.allCategories.first,
      );
    } else {
      _selectedCategory = provider.allCategories.first;
    }
  }

  void _handleStart() {
    if (_selectedCategory == null) return;
    context.read<GameProvider>().startNewGame(
      playerCount: _playerCount,
      impostorCount: _impostorCount,
      category: _selectedCategory!,
      timerLength: _timerLength,
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<GameProvider>();

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              IconButton(
                icon: const Icon(LucideIcons.arrowLeft),
                onPressed: widget.onCancel,
              ),
              const Text(
                'MISSION SETUP',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900, letterSpacing: -1),
              ),
            ],
          ),
          const SizedBox(height: 32),
          _buildSectionTitle('OPERATIVES'),
          _buildCounter(
            'Number of Players',
            _playerCount,
            (val) => setState(() {
              _playerCount = val.clamp(3, 12);
              if (_impostorCount >= _playerCount - 1) {
                _impostorCount = _playerCount - 2;
              }
            }),
          ),
          const SizedBox(height: 16),
          _buildCounter(
            'Number of Impostors',
            _impostorCount,
            (val) => setState(() => _impostorCount = val.clamp(1, _playerCount - 2)),
          ),
          const SizedBox(height: 32),
          _buildSectionTitle('MISSION PARAMETERS'),
          _buildCategorySelector(provider.allCategories),
          const SizedBox(height: 16),
          _buildTimerSelector(),
          const SizedBox(height: 48),
          SizedBox(
            width: double.infinity,
            height: 64,
            child: ElevatedButton(
              onPressed: _handleStart,
              style: ElevatedButton.styleFrom(
                backgroundColor: AppTheme.primaryColor,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                elevation: 0,
              ),
              child: const Text(
                'INITIALIZE MISSION',
                style: TextStyle(fontWeight: FontWeight.w900, fontSize: 18, letterSpacing: 1),
              ),
            ),
          ),
          const SizedBox(height: 40),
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

  Widget _buildCounter(String label, int value, Function(int) onChange) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isDark ? AppTheme.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          Row(
            children: [
              _buildRoundButton(LucideIcons.minus, () => onChange(value - 1)),
              const SizedBox(width: 20),
              Text(value.toString(), style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900)),
              const SizedBox(width: 20),
              _buildRoundButton(LucideIcons.plus, () => onChange(value + 1)),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildRoundButton(IconData icon, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(
          color: AppTheme.slate100.withValues(alpha: Theme.of(context).brightness == Brightness.dark ? 0.1 : 1),
          shape: BoxShape.circle,
        ),
        child: Icon(icon, size: 20),
      ),
    );
  }

  Widget _buildCategorySelector(List<Category> categories) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isDark ? AppTheme.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('Category', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          const SizedBox(height: 16),
          DropdownButtonHideUnderline(
            child: DropdownButton<Category>(
              value: _selectedCategory,
              isExpanded: true,
              dropdownColor: isDark ? AppTheme.darkCard : Colors.white,
              borderRadius: BorderRadius.circular(16),
              items: categories.map((cat) {
                return DropdownMenuItem(
                  value: cat,
                  child: Row(
                    children: [
                      Icon(LucideIcons.layoutGrid, size: 18, color: AppTheme.primaryColor),
                      const SizedBox(width: 12),
                      Text(cat.name, style: const TextStyle(fontWeight: FontWeight.w600)),
                    ],
                  ),
                );
              }).toList(),
              onChanged: (val) => setState(() => _selectedCategory = val),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTimerSelector() {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final options = [30, 60, 90, 120, 180];

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isDark ? AppTheme.darkCard : Colors.white,
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('Discussion Timer', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          const SizedBox(height: 16),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: options.map((opt) {
              final isSelected = _timerLength == opt;
              return GestureDetector(
                onTap: () => setState(() => _timerLength = opt),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                  decoration: BoxDecoration(
                    color: isSelected ? AppTheme.primaryColor : (isDark ? Colors.white.withValues(alpha: 0.05) : AppTheme.slate100),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    '${opt}s',
                    style: TextStyle(
                      color: isSelected ? Colors.white : AppTheme.slate500,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }
}
