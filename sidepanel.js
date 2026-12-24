document.addEventListener('DOMContentLoaded', async () => {
  let settings = await StorageManager.get();
  const container = document.getElementById('categories-container');
  const tplCategory = document.getElementById('tpl-category');
  const tplTab = document.getElementById('tpl-tab');
  const searchInput = document.getElementById('search-input');
  const emptyState = document.getElementById('empty-search-state');
  const focusToggle = document.getElementById('focus-mode-toggle');
  const focusCategory = document.getElementById('focus-category');
  const settingsDialog = document.getElementById('settings-dialog');
  const quickLaunchList = document.getElementById('quick-launch-list');
  const quickLaunchUrl = document.getElementById('quick-launch-url');
  const settingsError = document.getElementById('settings-error');
  const categoryIcons = {
    AI: '✦',
    Google: 'G',
    Education: '▣',
    Social: '♡',
    Work: '▤',
    Entertainment: '▶',
    News: '▧',
    Unorganised: '◇'
  };

  function populateFocusCategories() {
    focusCategory.replaceChildren();
    settings.categories.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      focusCategory.appendChild(option);
    });
  }

  function showFocusControls() {
    focusToggle.checked = settings.preferences.focusMode;
    focusCategory.value = settings.preferences.focusTarget;
    focusCategory.classList.toggle('hidden', !settings.preferences.focusMode);
  }

  async function renderTabs() {
    const tabs = await chrome.tabs.query({});
    document.getElementById('footer-tab-count').textContent = String(tabs.length);
    container.replaceChildren();

    const grouped = Object.fromEntries(settings.categories.map(category => [category, []]));
    tabs.forEach(tab => {
      const category = Categorizer.getCategory(tab.url, settings);
      (grouped[category] || grouped.Unorganised).push(tab);
    });

    settings.categories.forEach(category => {
      const categoryTabs = grouped[category];
      if (!categoryTabs || categoryTabs.length === 0) return;

      const clone = tplCategory.content.cloneNode(true);
      const groupEl = clone.querySelector('.category-group');
      const headerEl = clone.querySelector('.category-header');
      const tabsEl = clone.querySelector('.category-tabs');
      const expandButton = clone.querySelector('.expand-btn');
      const collapsed = settings.preferences.collapsedCategories.includes(category);

      groupEl.classList.add(`category-${category.toLowerCase()}`);
      clone.querySelector('.category-name').textContent = category;
      clone.querySelector('.category-icon').textContent = categoryIcons[category] || '◇';
      clone.querySelector('.category-count').textContent = categoryTabs.length;
      expandButton.setAttribute('aria-expanded', String(!collapsed));
      expandButton.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Collapse'} ${category}`);

      if (collapsed) groupEl.classList.add('collapsed');
      if (settings.preferences.focusMode && settings.preferences.focusTarget === category) {
        groupEl.classList.add('focused-target');
      }

      headerEl.addEventListener('click', async () => {
        if (settings.preferences.focusMode && settings.preferences.focusTarget === category) {
          groupEl.classList.remove('collapsed');
          expandButton.setAttribute('aria-expanded', 'true');
          return;
        }
        groupEl.classList.toggle('collapsed');
        const isCollapsed = groupEl.classList.contains('collapsed');
        expandButton.setAttribute('aria-expanded', String(!isCollapsed));
        expandButton.setAttribute('aria-label', `${isCollapsed ? 'Expand' : 'Collapse'} ${category}`);
        settings.preferences.collapsedCategories = isCollapsed
          ? [...new Set([...settings.preferences.collapsedCategories, category])]
          : settings.preferences.collapsedCategories.filter(item => item !== category);
        await StorageManager.save(settings);
      });

      categoryTabs.forEach(tab => {
        const tabClone = tplTab.content.cloneNode(true);
        const tabEl = tabClone.querySelector('.tab-item');
        const titleEl = tabClone.querySelector('.tab-title');
        const urlEl = tabClone.querySelector('.tab-url');
        titleEl.textContent = tab.title || 'New Tab';

        try {
          urlEl.textContent = new URL(tab.url).hostname;
        } catch {
          urlEl.textContent = 'Empty';
        }

        const faviconEl = tabClone.querySelector('.tab-favicon');
        if (tab.url && !tab.url.startsWith('chrome://')) {
          const faviconUrl = new URL(chrome.runtime.getURL('/_favicon/'));
          faviconUrl.searchParams.set('pageUrl', tab.url);
          faviconUrl.searchParams.set('size', '32');
          faviconEl.src = faviconUrl.toString();
        } else {
          faviconEl.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iI2ExYTFhYSIgdmlld0JveD0iMCAwIDE2IDE2Ij48cGF0aCBkPSJNMCAydjEyYzAgMS4xLjkgMiAyIDJoMTJjMS4xIDAgMi0uOSAyLTJWQzE2IC45IDE1LjEgMCAxNCAwSDJDLjkgMCAwIC45IDAgem0yLTFoMTJjLjU1IDAgMSAuNDUgMSAxVjNoLTE2VjJjMC0uNTUuNDUtMSAxLTF6bTE0IDR2OGMwIC41NS0uNDUgMS0xIDFINUM0LjQ1IDE1IDQgMTQuNTUgNCAxNFY1aDEyeiIvPjwvc3ZnPg==';
        }

        if (tab.active) tabEl.classList.add('active-tab');
        tabEl.addEventListener('click', () => {
          chrome.tabs.update(tab.id, { active: true });
          chrome.windows.update(tab.windowId, { focused: true });
        });

        tabClone.querySelector('.close-btn').addEventListener('click', event => {
          event.stopPropagation();
          chrome.tabs.remove(tab.id);
        });

        tabEl.dataset.title = (tab.title || '').toLowerCase();
        tabEl.dataset.url = (tab.url || '').toLowerCase();
        tabsEl.appendChild(tabClone);
      });

      container.appendChild(groupEl);
    });

    applySearch(searchInput.value);
  }

  function applySearch(query) {
    const normalizedQuery = query.trim().toLowerCase();
    let visibleCount = 0;

    document.querySelectorAll('.category-group').forEach(group => {
      const tabs = [...group.querySelectorAll('.tab-item')];
      const matchingTabs = tabs.filter(tab => {
        const matches = tab.dataset.title.includes(normalizedQuery) || tab.dataset.url.includes(normalizedQuery);
        tab.classList.toggle('hidden', !matches);
        if (matches) visibleCount++;
        return matches;
      });

      if (normalizedQuery) {
        group.classList.toggle('hidden', matchingTabs.length === 0);
        if (matchingTabs.length > 0) group.classList.remove('collapsed');
      } else {
        group.classList.remove('hidden');
        group.classList.toggle('collapsed', settings.preferences.collapsedCategories.includes(
          group.querySelector('.category-name').textContent
        ));
      }
    });

    emptyState.classList.toggle('hidden', !normalizedQuery || visibleCount > 0);
  }

  async function updateFocus(targetCategory) {
    const categoryExists = settings.categories.includes(targetCategory);
    if (!categoryExists) {
      await disableFocus();
      return;
    }

    if (!settings.preferences.focusMode) {
      settings.preferences.preFocusSnapshot = [...settings.preferences.collapsedCategories];
    }
    settings.preferences.focusMode = true;
    settings.preferences.focusTarget = targetCategory;
    settings.preferences.collapsedCategories = settings.categories.filter(category => category !== targetCategory);
    await StorageManager.save(settings);
    showFocusControls();
    await renderTabs();
  }

  async function disableFocus() {
    if (settings.preferences.focusMode) {
      settings.preferences.collapsedCategories = [...settings.preferences.preFocusSnapshot];
      settings.preferences.focusMode = false;
      settings.preferences.preFocusSnapshot = [];
      await StorageManager.save(settings);
    }
    showFocusControls();
    await renderTabs();
  }

  function renderQuickLaunchLinks() {
    quickLaunchList.replaceChildren();
    if (settings.quickLaunch.length === 0) {
      const emptyItem = document.createElement('li');
      emptyItem.className = 'quick-launch-empty';
      emptyItem.textContent = 'No Quick Launch links yet.';
      quickLaunchList.appendChild(emptyItem);
      return;
    }

    settings.quickLaunch.forEach((url, index) => {
      const item = document.createElement('li');
      item.className = 'quick-launch-item';
      const label = document.createElement('span');
      label.className = 'quick-launch-link';
      label.textContent = url;
      label.title = url;
      const removeButton = document.createElement('button');
      removeButton.className = 'quick-launch-remove';
      removeButton.type = 'button';
      removeButton.textContent = '−';
      removeButton.setAttribute('aria-label', `Remove ${url}`);
      removeButton.addEventListener('click', async () => {
        settings.quickLaunch.splice(index, 1);
        await StorageManager.save(settings);
        renderQuickLaunchLinks();
      });
      item.append(label, removeButton);
      quickLaunchList.appendChild(item);
    });
  }

  populateFocusCategories();
  if (!settings.categories.includes(settings.preferences.focusTarget)) {
    settings.preferences.focusMode = false;
    settings.preferences.collapsedCategories = [...settings.preferences.preFocusSnapshot];
    settings.preferences.preFocusSnapshot = [];
    settings.preferences.focusTarget = settings.categories[0] || 'Unorganised';
    await StorageManager.save(settings);
  } else if (settings.preferences.focusMode) {
    settings.preferences.collapsedCategories = settings.preferences.collapsedCategories
      .filter(category => category !== settings.preferences.focusTarget);
    await StorageManager.save(settings);
  }
  showFocusControls();
  renderQuickLaunchLinks();

  searchInput.addEventListener('input', event => applySearch(event.target.value));
  focusToggle.addEventListener('change', async () => {
    if (focusToggle.checked) await updateFocus(focusCategory.value);
    else await disableFocus();
  });
  focusCategory.addEventListener('change', async () => {
    if (settings.preferences.focusMode) await updateFocus(focusCategory.value);
  });
  document.getElementById('btn-settings').addEventListener('click', () => {
    renderQuickLaunchLinks();
    settingsError.classList.add('hidden');
    settingsDialog.showModal();
    quickLaunchUrl.focus();
  });
  document.getElementById('btn-close-settings').addEventListener('click', () => settingsDialog.close());
  settingsDialog.addEventListener('click', event => {
    if (event.target === settingsDialog) settingsDialog.close();
  });
  document.getElementById('quick-launch-form').addEventListener('submit', async event => {
    event.preventDefault();
    settingsError.classList.add('hidden');
    let parsedUrl;
    try {
      parsedUrl = new URL(quickLaunchUrl.value.trim());
    } catch {
      settingsError.textContent = 'Enter a valid URL beginning with http:// or https://.';
      settingsError.classList.remove('hidden');
      return;
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      settingsError.textContent = 'Only http:// and https:// links can be added.';
      settingsError.classList.remove('hidden');
      return;
    }

    const normalizedUrl = parsedUrl.href;
    if (settings.quickLaunch.includes(normalizedUrl)) {
      settingsError.textContent = 'That link is already in Quick Launch.';
      settingsError.classList.remove('hidden');
      return;
    }

    settings.quickLaunch.push(normalizedUrl);
    await StorageManager.save(settings);
    quickLaunchUrl.value = '';
    renderQuickLaunchLinks();
    quickLaunchUrl.focus();
  });

  document.getElementById('btn-new-tab').addEventListener('click', () => {
    chrome.tabs.create({ active: true });
  });

  document.getElementById('btn-open-all').addEventListener('click', async () => {
    settings = await StorageManager.get();
    const openTabs = await chrome.tabs.query({});
    const openHosts = new Set();
    openTabs.forEach(tab => {
      try {
        openHosts.add(new URL(tab.url).hostname);
      } catch {
        // Browser-internal tabs do not have a usable web hostname.
      }
    });

    for (const url of settings.quickLaunch) {
      let parsedUrl;
      try {
        parsedUrl = new URL(url);
      } catch {
        console.error('Skipping invalid Quick Launch URL:', url);
        continue;
      }
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        console.error('Skipping unsupported Quick Launch URL:', url);
        continue;
      }
      if (!openHosts.has(parsedUrl.hostname)) {
        await chrome.tabs.create({ url, active: false });
        openHosts.add(parsedUrl.hostname);
      }
    }
  });

  chrome.tabs.onCreated.addListener(renderTabs);
  chrome.tabs.onRemoved.addListener(renderTabs);
  chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if (changeInfo.status === 'complete' || changeInfo.title) renderTabs();
  });
  chrome.tabs.onActivated.addListener(renderTabs);

  await renderTabs();
});
