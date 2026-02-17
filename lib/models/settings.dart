class Settings {
  final bool darkMode;
  final String language;
  final bool soundEnabled;
  final bool hapticsEnabled;

  Settings({
    this.darkMode = false,
    this.language = 'en',
    this.soundEnabled = true,
    this.hapticsEnabled = true,
  });

  factory Settings.fromJson(Map<String, dynamic> json) => Settings(
    darkMode: json['darkMode'] ?? false,
    language: json['language'] ?? 'en',
    soundEnabled: json['soundEnabled'] ?? true,
    hapticsEnabled: json['hapticsEnabled'] ?? true,
  );

  Map<String, dynamic> toJson() => {
    'darkMode': darkMode,
    'language': language,
    'soundEnabled': soundEnabled,
    'hapticsEnabled': hapticsEnabled,
  };

  Settings copyWith({
    bool? darkMode,
    String? language,
    bool? soundEnabled,
    bool? hapticsEnabled,
  }) {
    return Settings(
      darkMode: darkMode ?? this.darkMode,
      language: language ?? this.language,
      soundEnabled: soundEnabled ?? this.soundEnabled,
      hapticsEnabled: hapticsEnabled ?? this.hapticsEnabled,
    );
  }
}
