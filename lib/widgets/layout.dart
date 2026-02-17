import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../app_theme.dart';

class AppLayout extends StatelessWidget {
  final Widget child;
  final String activeTab;
  final Function(String) onTabChange;
  final bool showNav;

  const AppLayout({
    super.key,
    required this.child,
    this.activeTab = 'home',
    required this.onTabChange,
    this.showNav = true,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            Expanded(child: child),
            if (showNav)
              Container(
                padding: const EdgeInsets.symmetric(vertical: 16, horizontal: 24),
                decoration: BoxDecoration(
                  color: isDark ? AppTheme.darkCard : Colors.white,
                  border: Border(
                    top: BorderSide(
                      color: isDark ? Colors.white.withValues(alpha: 0.05) : AppTheme.slate200,
                    ),
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    _NavButton(
                      icon: LucideIcons.home,
                      label: 'Home',
                      isActive: activeTab == 'home',
                      isDark: isDark,
                      onTap: () => onTabChange('home'),
                    ),
                    _NavButton(
                      icon: LucideIcons.layoutGrid,
                      label: 'Categories',
                      isActive: activeTab == 'categories',
                      isDark: isDark,
                      onTap: () => onTabChange('categories'),
                    ),
                    _NavButton(
                      icon: LucideIcons.barChart2,
                      label: 'Stats',
                      isActive: activeTab == 'stats',
                      isDark: isDark,
                      onTap: () => onTabChange('stats'),
                    ),
                    _NavButton(
                      icon: LucideIcons.settings,
                      label: 'Settings',
                      isActive: activeTab == 'settings',
                      isDark: isDark,
                      onTap: () => onTabChange('settings'),
                    ),
                  ],
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class _NavButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool isActive;
  final bool isDark;
  final VoidCallback onTap;

  const _NavButton({
    required this.icon,
    required this.label,
    required this.isActive,
    required this.isDark,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final color = isActive
        ? AppTheme.primaryColor
        : (isDark ? AppTheme.slate500 : AppTheme.slate400);

    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, color: color, size: 24),
          const SizedBox(height: 4),
          Text(
            label,
            style: TextStyle(
              color: color,
              fontSize: 12,
              fontWeight: isActive ? FontWeight.bold : FontWeight.normal,
            ),
          ),
          if (isActive)
            Container(
              margin: const EdgeInsets.only(top: 4),
              width: 4,
              height: 4,
              decoration: const BoxDecoration(
                color: AppTheme.primaryColor,
                shape: BoxShape.circle,
              ),
            ),
        ],
      ),
    );
  }
}
