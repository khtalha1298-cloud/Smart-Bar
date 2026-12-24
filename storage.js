const DefaultSettings = {
  version: 1,
  categories: ['AI', 'Google', 'Education', 'Social', 'Work', 'Entertainment', 'News', 'Unorganised'],
  domainRules: {
    'chatgpt.com': 'AI',
    'openai.com': 'AI',
    'gemini.google.com': 'AI',
    'claude.ai': 'AI',
    'anthropic.com': 'AI',
    'deepseek.com': 'AI',
    'poe.com': 'AI',
    'perplexity.ai': 'AI',
    'grok.com': 'AI',
    'kimi.moonshot.cn': 'AI',
    'huggingface.co': 'AI',
    'copilot.microsoft.com': 'AI',
    'midjourney.com': 'AI',
    'character.ai': 'AI',
    'mail.google.com': 'Google',
    'drive.google.com': 'Google',
    'docs.google.com': 'Google',
    'sheets.google.com': 'Google',
    'slides.google.com': 'Google',
    'calendar.google.com': 'Google',
    'meet.google.com': 'Google',
    'classroom.google.com': 'Google',
    'keep.google.com': 'Google',
    'contacts.google.com': 'Google',
    'maps.google.com': 'Google',
    'photos.google.com': 'Google',
    'sites.google.com': 'Google',
    'console.cloud.google.com': 'Google',
    'notebooklm.google.com': 'Google',
    'translate.google.com': 'Google',
    'myaccount.google.com': 'Google',
    'google.com': 'Google',
    'news.google.com': 'Google',
    'vids.google.com': 'Google',
    'one.google.com': 'Google',
    'shopping.google.com': 'Google',
    'play.google.com': 'Google',
    'myadcenter.google.com': 'Google',
    'chat.google.com': 'Google',
    'earth.google.com': 'Google',
    'artsandculture.google.com': 'Google',
    'ads.google.com': 'Google',
    'merchants.google.com': 'Google',
    'books.google.com': 'Google',
    'chromewebstore.google.com': 'Google',
    'passwords.google.com': 'Google',
    'analytics.google.com': 'Google',
    'wallet.google.com': 'Google',
    'tasks.google.com': 'Google',
    'blogger.com': 'Google',
    'canvas.instructure.com': 'Education',
    'blackboard.com': 'Education',
    'coursera.org': 'Education',
    'udemy.com': 'Education',
    'edx.org': 'Education',
    'khanacademy.org': 'Education',
    'quizlet.com': 'Education',
    'brainly.com': 'Education',
    'duolingo.com': 'Education',
    'researchgate.net': 'Education',
    'academia.edu': 'Education',
    'skillshare.com': 'Education',
    'codecademy.com': 'Education',
    'pluralsight.com': 'Education',
    'discord.com': 'Social',
    'instagram.com': 'Social',
    'twitter.com': 'Social',
    'x.com': 'Social',
    'facebook.com': 'Social',
    'linkedin.com': 'Social',
    'web.whatsapp.com': 'Social',
    'reddit.com': 'Social',
    'tiktok.com': 'Social',
    'pinterest.com': 'Social',
    'snapchat.com': 'Social',
    'telegram.org': 'Social',
    'tumblr.com': 'Social',
    'quora.com': 'Social',
    'threads.net': 'Social',
    'github.com': 'Work',
    'gitlab.com': 'Work',
    'bitbucket.org': 'Work',
    'stackoverflow.com': 'Work',
    'slack.com': 'Work',
    'trello.com': 'Work',
    'asana.com': 'Work',
    'atlassian.net': 'Work',
    'notion.so': 'Work',
    'zoom.us': 'Work',
    'figma.com': 'Work',
    'teams.microsoft.com': 'Work',
    'canva.com': 'Work',
    'linear.app': 'Work',
    'aws.amazon.com': 'Work',
    'twitch.tv': 'Entertainment',
    'dailymotion.com': 'Entertainment',
    'netflix.com': 'Entertainment',
    'youtube.com': 'Entertainment',
    'music.youtube.com': 'Entertainment',
    'hulu.com': 'Entertainment',
    'spotify.com': 'Entertainment',
    'disneyplus.com': 'Entertainment',
    'primevideo.com': 'Entertainment',
    'max.com': 'Entertainment',
    'crunchyroll.com': 'Entertainment',
    'vimeo.com': 'Entertainment',
    'soundcloud.com': 'Entertainment',
    'apple.com/music': 'Entertainment',
    'bbc.com': 'News',
    'cnn.com': 'News',
    'nytimes.com': 'News',
    'theguardian.com': 'News',
    'reuters.com': 'News',
    'bloomberg.com': 'News',
    'aljazeera.com': 'News',
    'forbes.com': 'News',
    'wsj.com': 'News',
    'washingtonpost.com': 'News',
    'news.ycombinator.com': 'News',
    'techcrunch.com': 'News',
    'theverge.com': 'News',
    'wired.com': 'News'
  },
  manualAssignments: {},
  quickLaunch: [
    "https://music.youtube.com/",
    "https://chatgpt.com/",
    "https://gemini.google.com/",
    "https://www.youtube.com/",
    "https://web.whatsapp.com/"
  ],
  workspaces: [],
  preferences: {
    focusMode: false,
    focusTarget: 'AI',
    preFocusSnapshot: [],
    collapsedCategories: [],
    theme: "dark"
  }
};

const StorageManager = {
  async get() {
    const data = await chrome.storage.local.get('smartSideData');
    if (!data.smartSideData) {
      const initialSettings = structuredClone(DefaultSettings);
      await chrome.storage.local.set({ smartSideData: initialSettings });
      return initialSettings;
    }

    const savedSettings = data.smartSideData;
    const savedCategories = Array.isArray(savedSettings.categories)
      ? savedSettings.categories
      : DefaultSettings.categories;
    const settings = {
      ...structuredClone(DefaultSettings),
      ...savedSettings,
      categories: [...new Set([...savedCategories, 'Google'])],
      domainRules: { ...(savedSettings.domainRules || {}), ...DefaultSettings.domainRules },
      manualAssignments: { ...DefaultSettings.manualAssignments, ...(savedSettings.manualAssignments || {}) },
      quickLaunch: Array.isArray(savedSettings.quickLaunch)
        ? savedSettings.quickLaunch
        : [...DefaultSettings.quickLaunch],
      preferences: {
        ...DefaultSettings.preferences,
        ...(savedSettings.preferences || {}),
        collapsedCategories: Array.isArray(savedSettings.preferences?.collapsedCategories)
          ? savedSettings.preferences.collapsedCategories
          : [],
        preFocusSnapshot: Array.isArray(savedSettings.preferences?.preFocusSnapshot)
          ? savedSettings.preferences.preFocusSnapshot
          : []
      }
    };
    await chrome.storage.local.set({ smartSideData: settings });
    return settings;
  },
  
  async save(newData) {
    await chrome.storage.local.set({ smartSideData: newData });
  }
};