const Categorizer = {
  getCategory(url, settings) {
    if (!url || url.startsWith('chrome://') || url.startsWith('edge://') || url.startsWith('about:')) {
      return 'Unorganised';
    }

    try {
      const urlObj = new URL(url);
      let hostname = urlObj.hostname.toLowerCase();
      hostname = hostname.replace(/^www\./, '');

      if (settings.manualAssignments[hostname]) {
        return settings.manualAssignments[hostname];
      }

      if (settings.domainRules[hostname]) {
        return settings.domainRules[hostname];
      }

      const pathRule = Object.entries(settings.domainRules).find(([rule]) => {
        const separatorIndex = rule.indexOf('/');
        if (separatorIndex === -1) return false;

        const ruleHost = rule.slice(0, separatorIndex);
        const rulePath = rule.slice(separatorIndex);
        return hostname === ruleHost
          && (urlObj.pathname === rulePath || urlObj.pathname.startsWith(`${rulePath}/`));
      });
      if (pathRule) {
        return pathRule[1];
      }
      
      const parts = hostname.split('.');
      if (parts.length > 2) {
        const rootDomain = parts.slice(-2).join('.');
        if (settings.domainRules[rootDomain]) {
          return settings.domainRules[rootDomain];
        }
      }

      return 'Unorganised';
    } catch (e) {
      return 'Unorganised';
    }
  }
};