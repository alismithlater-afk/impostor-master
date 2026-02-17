import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../app_theme.dart';

class ComingSoonScreen extends StatelessWidget {
  final VoidCallback onBack;

  const ComingSoonScreen({super.key, required this.onBack});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      backgroundColor: isDark ? AppTheme.darkBg : AppTheme.lightBg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(32),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                padding: const EdgeInsets.all(32),
                decoration: BoxDecoration(
                  color: AppTheme.primaryColor.withValues(alpha: 0.1),
                  shape: BoxShape.circle,
                ),
                child: const Icon(LucideIcons.rocket, color: AppTheme.primaryColor, size: 64),
              ),
              const SizedBox(height: 48),
              const Text(
                'COMING SOON',
                style: TextStyle(fontSize: 32, fontWeight: FontWeight.w900, letterSpacing: -1),
              ),
              const SizedBox(height: 16),
              const Text(
                'We are working hard to bring you the best online social deduction experience. Stay tuned!',
                textAlign: TextAlign.center,
                style: TextStyle(color: AppTheme.slate500, fontSize: 16, height: 1.5),
              ),
              const SizedBox(height: 64),
              SizedBox(
                width: double.infinity,
                height: 64,
                child: ElevatedButton(
                  onPressed: onBack,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: isDark ? Colors.white : AppTheme.slate900,
                    foregroundColor: isDark ? AppTheme.slate900 : Colors.white,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                  ),
                  child: const Text('BACK TO BASE', style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: 1)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
