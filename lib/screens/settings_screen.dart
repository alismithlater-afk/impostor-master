import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../app_theme.dart';
import '../providers/game_provider.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<GameProvider>();
    final settings = provider.settings;

    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'SETTINGS',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900, letterSpacing: -1),
          ),
          const SizedBox(height: 32),
          _buildSectionTitle('PREFERENCES'),
          _buildSettingTile(
            icon: LucideIcons.moon,
            title: 'Dark Mode',
            trailing: Switch(
              value: settings.darkMode,
              activeThumbColor: AppTheme.primaryColor,
              onChanged: (val) {
                provider.updateSettings(settings.copyWith(darkMode: val));
              },
            ),
          ),
          const SizedBox(height: 16),
          _buildSettingTile(
            icon: LucideIcons.volume2,
            title: 'Sound Effects',
            trailing: Switch(
              value: settings.soundEnabled,
              activeThumbColor: AppTheme.primaryColor,
              onChanged: (val) {
                provider.updateSettings(settings.copyWith(soundEnabled: val));
              },
            ),
          ),
          const SizedBox(height: 16),
          _buildSettingTile(
            icon: LucideIcons.vibrate,
            title: 'Haptic Feedback',
            trailing: Switch(
              value: settings.hapticsEnabled,
              activeThumbColor: AppTheme.primaryColor,
              onChanged: (val) {
                provider.updateSettings(settings.copyWith(hapticsEnabled: val));
              },
            ),
          ),
          const SizedBox(height: 32),
          _buildSectionTitle('ACCOUNT'),
          _buildSettingTile(
            icon: LucideIcons.logOut,
            title: 'Sign Out',
            titleColor: Colors.red,
            onTap: () {
              provider.logout();
            },
          ),
          const SizedBox(height: 48),
          Center(
            child: Column(
              children: [
                const Text(
                  'Impostor Master v1.0.0',
                  style: TextStyle(color: AppTheme.slate400, fontSize: 12, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 8),
                Text(
                  'MADE WITH ❤️ BY OPERATIVES',
                  style: TextStyle(color: AppTheme.slate400.withValues(alpha: 0.5), fontSize: 10, fontWeight: FontWeight.w900, letterSpacing: 1),
                ),
              ],
            ),
          ),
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

  Widget _buildSettingTile({
    required IconData icon,
    required String title,
    Widget? trailing,
    Color? titleColor,
    VoidCallback? onTap,
  }) {
    return Builder(
      builder: (context) {
        final isDark = Theme.of(context).brightness == Brightness.dark;
        return GestureDetector(
          onTap: onTap,
          child: Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: isDark ? AppTheme.darkCard : Colors.white,
              borderRadius: BorderRadius.circular(24),
              border: Border.all(color: isDark ? Colors.white.withValues(alpha: 0.05) : AppTheme.slate100),
            ),
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: (titleColor ?? AppTheme.primaryColor).withValues(alpha: 0.1),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(icon, color: titleColor ?? AppTheme.primaryColor, size: 20),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Text(
                    title,
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 16,
                      color: titleColor,
                    ),
                  ),
                ),
                trailing ?? const SizedBox.shrink(),
              ],
            ),
          ),
        );
      }
    );
  }
}
