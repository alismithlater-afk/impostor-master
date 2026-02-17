import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../app_theme.dart';

enum LogoVariant { icon, full }

class Logo extends StatelessWidget {
  final LogoVariant variant;
  final double size;

  const Logo({
    super.key,
    this.variant = LogoVariant.full,
    this.size = 32,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    Widget iconWidget = Stack(
      alignment: Alignment.center,
      children: [
        // Outer glow
        Container(
          width: size * 1.2,
          height: size * 1.2,
          decoration: BoxDecoration(
            color: AppTheme.primaryColor.withValues(alpha: 0.2),
            borderRadius: BorderRadius.circular(size * 0.3),
          ),
        ),
        // Main icon box
        Container(
          width: size,
          height: size,
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A), // slate-900
            borderRadius: BorderRadius.circular(size * 0.25),
            border: Border.all(color: const Color(0xFF1E293B)), // slate-800
            boxShadow: [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.3),
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Stack(
            alignment: Alignment.center,
            children: [
              // Subtle gradient overlay
              Positioned.fill(
                child: Container(
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      colors: [AppTheme.primaryColor.withValues(alpha: 0.2), Colors.transparent],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                  ),
                ),
              ),
              Icon(
                LucideIcons.shield,
                color: AppTheme.primaryColor,
                size: size * 0.6,
              ),
              // Corner light effect
              Positioned(
                top: 0,
                right: 0,
                child: Container(
                  width: size * 0.3,
                  height: size * 0.3,
                  decoration: BoxDecoration(
                    color: AppTheme.primaryColor.withValues(alpha: 0.5),
                    shape: BoxShape.circle,
                  ),
                ),
              ),
            ],
          ),
        ),
      ],
    );

    if (variant == LogoVariant.icon) return iconWidget;

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        iconWidget,
        const SizedBox(width: 12),
        RichText(
          text: TextSpan(
            style: TextStyle(
              fontSize: size * 0.65,
              fontWeight: FontWeight.w900,
              letterSpacing: -1.5,
              fontStyle: FontStyle.italic,
              color: isDark ? Colors.white : AppTheme.slate900,
            ),
            children: [
              const TextSpan(text: 'IMPOSTOR'),
              TextSpan(
                text: 'MASTER',
                style: TextStyle(color: AppTheme.primaryColor),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
