
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'app_theme.dart';
import 'providers/game_provider.dart';
import 'widgets/layout.dart';
import 'widgets/logo.dart';
import 'screens/login_screen.dart';
import 'screens/signup_screen.dart';
import 'screens/home_screen.dart';
import 'screens/setup_screen.dart';
import 'screens/categories_screen.dart';
import 'screens/settings_screen.dart';
import 'screens/statistics_screen.dart';
import 'screens/game_flow_screen.dart';
import 'screens/coming_soon_screen.dart';

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => GameProvider(),
      child: const ImpostorMasterApp(),
    ),
  );
}

class ImpostorMasterApp extends StatelessWidget {
  const ImpostorMasterApp({super.key});

  @override
  Widget build(BuildContext context) {
    final settings = context.watch<GameProvider>().settings;

    return MaterialApp(
      title: 'Impostor Master',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: settings.darkMode ? ThemeMode.dark : ThemeMode.light,
      home: const AppContent(),
    );
  }
}

class AppContent extends StatefulWidget {
  const AppContent({super.key});

  @override
  State<AppContent> createState() => _AppContentState();
}

class _AppContentState extends State<AppContent> {
  String _activeTab = 'home';
  String? _preSelectedCategory;

  void _setActiveTab(String tab) {
    setState(() {
      _preSelectedCategory = null;
      _activeTab = tab;
    });
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<GameProvider>();
    final isDark = provider.settings.darkMode;

    if (provider.authLoading) {
      return Scaffold(
        backgroundColor: isDark ? const Color(0xFF020617) : Colors.white,
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Logo(variant: LogoVariant.icon, size: 80),
              const SizedBox(height: 48),
              CircularProgressIndicator(
                valueColor: AlwaysStoppedAnimation<Color>(AppTheme.primaryColor),
              ),
            ],
          ),
        ),
      );
    }

    if (!provider.isAuthenticated) {
      if (_activeTab == 'signup') {
        return SignupScreen(onLogin: () => _setActiveTab('home'));
      }
      if (_activeTab == 'coming_soon') {
        return ComingSoonScreen(onBack: () => _setActiveTab('home'));
      }
      return LoginScreen(
        onSignup: () => _setActiveTab('signup'),
        onComingSoon: () => _setActiveTab('coming_soon'),
      );
    }

    if (_activeTab == 'coming_soon') {
      return ComingSoonScreen(onBack: () => _setActiveTab('home'));
    }

    if (provider.gameState != null) {
      return AppLayout(
        showNav: false,
        onTabChange: (_) {},
        child: const GameFlowScreen(),
      );
    }

    Widget content;
    switch (_activeTab) {
      case 'home':
        content = HomeScreen(
          onStartNew: () => _setActiveTab('setup'),
          onBrowseCategories: () => _setActiveTab('categories'),
          onHowToPlay: () => _setActiveTab('help'),
          onComingSoon: () => _setActiveTab('coming_soon'),
        );
        break;
      case 'categories':
        content = CategoriesScreen(
          onBack: () => _setActiveTab('home'),
          onSelect: (id) {
            setState(() {
              _preSelectedCategory = id;
              _activeTab = 'setup';
            });
          },
        );
        break;
      case 'setup':
        content = SetupScreen(
          initialCategoryId: _preSelectedCategory,
          onCancel: () {
            _setActiveTab('home');
          },
        );
        break;
      case 'stats':
        content = const StatisticsScreen();
        break;
      case 'settings':
        content = const SettingsScreen();
        break;
      case 'help':
        content = _HelpView(onBack: () => _setActiveTab('home'));
        break;
      default:
        content = HomeScreen(
          onStartNew: () => _setActiveTab('setup'),
          onBrowseCategories: () => _setActiveTab('categories'),
          onHowToPlay: () => _setActiveTab('help'),
          onComingSoon: () => _setActiveTab('coming_soon'),
        );
    }

    return AppLayout(
      activeTab: _activeTab == 'setup' ? 'home' : _activeTab,
      onTabChange: _setActiveTab,
      child: content,
    );
  }
}

class _HelpView extends StatelessWidget {
  final VoidCallback onBack;
  const _HelpView({required this.onBack});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return SingleChildScrollView(
      padding: const EdgeInsets.only(bottom: 40),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SizedBox(height: 20),
          const Text(
            'HOW TO PLAY',
            style: TextStyle(fontSize: 32, fontWeight: FontWeight.w900, letterSpacing: -1),
          ),
          const SizedBox(height: 32),
          const _RuleStep(
            number: '1',
            title: 'Pass the Phone',
            description: 'Sit in a circle. The host sets up the game and passes the device around.',
          ),
          const SizedBox(height: 32),
          const _RuleStep(
            number: '2',
            title: 'Reveal Roles',
            description: 'Each player views their role in secret. Normal agents see a word; impostors see a cryptic hint.',
          ),
          const SizedBox(height: 32),
          const _RuleStep(
            number: '3',
            title: 'Interrogate',
            description: 'Discuss the category. Ask vague questions to expose the fraud without giving away the word.',
          ),
          const SizedBox(height: 32),
          const _RuleStep(
            number: '4',
            title: 'Identify & Vote',
            description: 'The impostor must blend in and guess the word. At the end, vote to eliminate the suspect.',
          ),
          const SizedBox(height: 48),
          GestureDetector(
            onTap: onBack,
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(vertical: 24),
              decoration: BoxDecoration(
                color: isDark ? Colors.white : const Color(0xFF0F172A),
                borderRadius: BorderRadius.circular(40),
              ),
              child: Text(
                'START MISSION',
                textAlign: TextAlign.center,
                style: TextStyle(
                  color: isDark ? const Color(0xFF0F172A) : Colors.white,
                  fontWeight: FontWeight.w900,
                  fontSize: 20,
                  letterSpacing: 1,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _RuleStep extends StatelessWidget {
  final String number;
  final String title;
  final String description;

  const _RuleStep({required this.number, required this.title, required this.description});

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 48,
          height: 48,
          decoration: BoxDecoration(
            color: AppTheme.primaryColor,
            borderRadius: BorderRadius.circular(16),
            boxShadow: [
              BoxShadow(color: AppTheme.primaryColor.withValues(alpha: 0.3), blurRadius: 10, offset: const Offset(0, 4)),
            ],
          ),
          child: Center(
            child: Text(
              number,
              style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w900),
            ),
          ),
        ),
        const SizedBox(width: 20),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, letterSpacing: -0.5),
              ),
              const SizedBox(height: 4),
              Text(
                description,
                style: const TextStyle(color: AppTheme.slate500, fontWeight: FontWeight.w500, fontSize: 16, height: 1.4),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
