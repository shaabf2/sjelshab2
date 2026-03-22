document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  applySettings();
  
  const hData = window.appStore.getData().home;
  if(hData && hData.sections) {
    const s3I = document.getElementById('s3-icon');
    if(s3I) s3I.innerHTML = (hData.sections.find(s=>s.id === 's3')?.icon || '').replace('<svg', '<svg style="width: 64px; height: 64px;"');

    const s4I = document.getElementById('s4-icon');
    if(s4I) s4I.innerHTML = (hData.sections.find(s=>s.id === 's4')?.icon || '').replace('<svg', '<svg style="width: 64px; height: 64px;"');

    const s5I = document.getElementById('s5-icon');
    if(s5I) s5I.innerHTML = (hData.sections.find(s=>s.id === 's5')?.icon || '').replace('<svg', '<svg style="width: 64px; height: 64px;"');
  }
  
  // Page specific initializers
  if (document.getElementById('home-title')) {
    loadHomeData();
  }
  if (document.getElementById('personal-info-container')) {
    loadPersonalInfoData();
  }
  if (document.getElementById('elements-list-container')) {
    loadElementsListData();
  }
  if (document.getElementById('fields-container')) {
    loadElementDetailsData();
  }
  if (document.getElementById('evaluation-list-container')) {
    loadEvaluationData();
  }
  if (document.getElementById('page-content')) {
    loadTextPageData();
  }
});

function initTheme() {
  const data = window.appStore.getData();
  const theme = data.settings.theme;
  
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  
  updateThemeIcon(theme);

  const themeToggleUrl = document.getElementById('theme-toggle');
  if (themeToggleUrl) {
    themeToggleUrl.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      if (newTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      
      window.appStore.update('settings', { theme: newTheme });
      updateThemeIcon(newTheme);
      applySettings(); // Re-apply for background overlay
    });
  }
}

function updateThemeIcon(theme) {
  const iconSvg = document.getElementById('theme-icon');
  if (!iconSvg) return;
  
  if (theme === 'dark') {
    iconSvg.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  } else {
    iconSvg.innerHTML = '<circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2"/><line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2"/><line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2"/><line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2"/>';
  }
}

function applySettings() {
  const data = window.appStore.getData();
  
  // Primary and secondary colors
  if(data.settings.primaryColor) {
    document.documentElement.style.setProperty('--primary', data.settings.primaryColor);
  }
  if(data.settings.secondaryColor) {
    document.documentElement.style.setProperty('--secondary', data.settings.secondaryColor);
  }
  
  // Data Text Color
  const dataColor = data.settings.dataColor || (data.settings.theme === 'dark' ? '#F8FAFC' : '#121212');
  document.documentElement.style.setProperty('--text-data', dataColor);
  
  // Icon Color
  document.documentElement.style.setProperty('--icon-color', data.settings.iconColor || '#1E88E5');
  
  // Admin Code visibility
  if (!data.settings.showAdminCode) {
    document.body.classList.add('hide-admin');
  } else {
    document.body.classList.remove('hide-admin');
  }
  
  // Background Image
  if(data.settings.backgroundImage) {
    const opacity = data.settings.bgOpacity !== undefined ? data.settings.bgOpacity : 0.7;
    const url = data.settings.backgroundImage;
  
    if (data.settings.theme === 'dark') {
      document.body.style.backgroundImage = `linear-gradient(rgba(15, 23, 42, ${opacity}), rgba(15, 23, 42, ${opacity})), url('${url}')`;
    } else {
      document.body.style.backgroundImage = `linear-gradient(rgba(255, 255, 255, ${opacity}), rgba(255, 255, 255, ${opacity})), url('${url}')`;
    }
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundAttachment = 'fixed';
  } else {
    document.body.style.backgroundImage = 'none';
  }
}

function loadHomeData() {
  const data = window.appStore.getData().home;
  
  // Set Texts
  document.getElementById('site-title-top').textContent = data.title;
  document.getElementById('home-title').textContent = data.title;
  document.getElementById('home-desc').textContent = data.description;
  
  document.getElementById('val-region').textContent = data.region;
  document.getElementById('val-school').textContent = data.school;
  document.getElementById('val-teacher').textContent = data.teacher;
  document.getElementById('val-principal').textContent = data.principal;
  
  document.getElementById('val-vision').textContent = data.vision;
  document.getElementById('val-mission').textContent = data.mission;
  document.getElementById('val-message').textContent = data.teacherMessage;
  
  // Render Sections
  const sectionsCont = document.getElementById('sections-container');
  sectionsCont.innerHTML = data.sections.map(sec => `
    <div class="card">
      <div class="card-icon">${sec.icon}</div>
      <h3 class="mb-2 w-full text-center" style="font-size: 1.25rem;">${sec.title}</h3>
      <p class="text-muted mb-4">${sec.desc}</p>
      <a href="${sec.link}" class="btn btn-outline" style="width: 100%;">دخول</a>
    </div>
  `).join('');
  
  // Render Features
  const featuresCont = document.getElementById('features-container');
  featuresCont.innerHTML = data.features.map(feat => `
    <div class="card" style="border: 1px solid var(--border-color);">
      <div class="card-icon" style="color: var(--primary);">${feat.icon}</div>
      <h3 class="mb-2 text-center" style="color: var(--primary); font-size: 1.125rem; font-weight: 700;">${feat.title}</h3>
      <p class="text-muted text-center" style="font-size: 0.875rem;">${feat.desc}</p>
    </div>
  `).join('');
}

function loadPersonalInfoData() {
  const data = window.appStore.getData().personalInfo;
  const container = document.getElementById('personal-info-container');
  
  container.innerHTML = data.map(item => `
    <div class="info-box" style="flex-direction: row; justify-content: space-between; text-align: right; padding: 1.5rem 2rem;">
      <div style="display: flex; align-items: center; gap: 1.5rem;">
        <div class="icon" style="margin: 0; display: flex; align-items: center;">${item.icon}</div>
        <div class="title" style="margin: 0; font-size: 1.125rem; font-weight: 600; color: var(--text-main);">${item.label}</div>
      </div>
      <div class="value" style="font-size: 1.125rem;">${item.value}</div>
    </div>
  `).join('');
}

function loadElementsListData() {
  const data = window.appStore.getData().performanceElements;
  const container = document.getElementById('elements-list-container');
  
  container.innerHTML = data.map((el, i) => `
    <a href="element.html?id=${el.id}" class="card" style="text-decoration: none; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 1rem; padding: 2rem;">
      <div class="card-icon" style="margin: 0; padding: 1rem; border-radius: var(--radius-sm); border: 2px solid var(--green-light); width: 80px; height: 80px; display: flex; align-items: center; justify-content: center;">
        ${el.icon}
      </div>
      <h3 style="color: var(--text-main); margin: 0; font-size: 1.125rem; font-weight: 700; text-align: center;">${el.title}</h3>
    </a>
  `).join('');
}

function loadElementDetailsData() {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  if(!id) {
    document.getElementById('element-title').textContent = 'عنصر غير موجود';
    return;
  }
  
  const data = window.appStore.getData().performanceElements;
  const element = data.find(e => e.id === id);
  if(!element) {
    document.getElementById('element-title').textContent = 'عنصر غير موجود';
    return;
  }
  
  document.getElementById('element-title').textContent = element.title;
  document.getElementById('drive-btn').href = element.driveLink;
  
  const container = document.getElementById('fields-container');
  container.innerHTML = element.fields.map((field, index) => `
    <label class="checkbox-row">
      <input type="checkbox" class="custom-checkbox" id="field-${index}">
      <span>${field}</span>
    </label>
  `).join('');
}

function loadEvaluationData() {
  const data = window.appStore.getData().evaluationItems || [];
  const container = document.getElementById('evaluation-list-container');
  
  container.innerHTML = data.map(item => `
    <div class="info-box" style="flex-direction: row; justify-content: space-between; align-items: center; padding: 1.5rem 2rem; border-radius: var(--radius-md);">
      <div style="font-size: 1.125rem; font-weight: 700; color: var(--text-main);">${item.text}</div>
      <div class="value" style="font-size: 1.125rem;">${item.weight}</div>
    </div>
  `).join('');
}

function loadTextPageData() {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  if(!id) {
    document.getElementById('page-title').textContent = 'صفحة غير موجودة';
    return;
  }
  
  const textPages = window.appStore.getData().textPages || {};
  const page = textPages[id];
  if(!page) {
    document.getElementById('page-title').textContent = 'صفحة غير موجودة';
    return;
  }
  
  document.getElementById('page-title').textContent = page.title;
  document.getElementById('site-title-top').textContent = page.title;
  
  const sec = window.appStore.getData().home.sections.find(s => s.id === id);
  const pIcon = document.getElementById('page-icon');
  if(sec && pIcon) {
    pIcon.innerHTML = sec.icon.replace('<svg', '<svg style="width: 64px; height: 64px;"');
  }
  
  // Convert basic newlines to <br> for simple formatting
  const formattedContent = page.content.replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
  document.getElementById('page-content').innerHTML = `<div style="padding: 1rem;">${formattedContent}</div>`;
}
