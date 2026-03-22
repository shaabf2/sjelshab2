document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  loadAllData();

  // Opacity slider display update
  const opacSlider = document.getElementById('set-bg-opacity');
  if (opacSlider) {
    opacSlider.addEventListener('input', (e) => {
      document.getElementById('bg-opacity-val').innerText = (e.target.value * 100).toFixed(0) + '%';
    });
  }
  bindEvents();
});

function initTabs() {
  const btns = document.querySelectorAll('.nav-btn[data-target]');
  const sections = document.querySelectorAll('.admin-section');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem('isAdmin');
    window.location.href = 'admin-login.html';
  });
}

function loadAllData() {
  const data = window.appStore.getData();

  // General & Theme
  document.getElementById('set-primary-color').value = data.settings.primaryColor;
  document.getElementById('set-secondary-color').value = data.settings.secondaryColor;
  document.getElementById('set-theme').value = data.settings.theme;
  document.getElementById('set-show-admin').value = data.settings.showAdminCode.toString();
  document.getElementById('set-bg-image').value = data.settings.backgroundImage || '';
  const opac = data.settings.bgOpacity !== undefined ? data.settings.bgOpacity : 0.7;
  document.getElementById('set-bg-opacity').value = opac;
  document.getElementById('bg-opacity-val').innerText = (opac * 100).toFixed(0) + '%';
  document.getElementById('set-data-color').value = data.settings.dataColor || '#121212';
  document.getElementById('set-icon-color').value = data.settings.iconColor || '#1E88E5';

  // Home
  document.getElementById('home-title').value = data.home.title;
  document.getElementById('home-desc').value = data.home.description;
  document.getElementById('home-region').value = data.home.region;
  document.getElementById('home-school').value = data.home.school;
  document.getElementById('home-teacher').value = data.home.teacher;
  document.getElementById('home-principal').value = data.home.principal;
  document.getElementById('home-vision').value = data.home.vision;
  document.getElementById('home-mission').value = data.home.mission;
  document.getElementById('home-message').value = data.home.teacherMessage;

  // Personal Info
  renderPersonalInfoEditor(data.personalInfo);

  // Elements
  const elSelect = document.getElementById('elements-select');
  elSelect.innerHTML = '<option value="">-- اختر العنصر للتعديل --</option>' +
    data.performanceElements.map(e => `<option value="${e.id}">${e.title}</option>`).join('');

  elSelect.addEventListener('change', (e) => loadElementEditor(e.target.value));

  // Evaluation
  if (data.evaluationItems) {
    renderEvaluationEditor(data.evaluationItems);
  }

  // Text Pages
  if (data.textPages) {
    renderTextPagesEditor(data.textPages);
  }
}

function renderPersonalInfoEditor(infoArr) {
  const container = document.getElementById('personal-list');
  container.innerHTML = infoArr.map((item, i) => `
    <div class="list-item-edit" data-id="${item.id}">
      <div class="grid-2">
        <div class="form-group mb-0">
          <label>عنوان الحقل ${i + 1}</label>
          <input type="text" class="form-control pi-label" value="${item.label}">
        </div>
        <div class="form-group mb-0">
          <label>القيمة</label>
          <input type="text" class="form-control pi-value" value="${item.value}">
        </div>
      </div>
    </div>
  `).join('');
}

function renderEvaluationEditor(evalArr) {
  const container = document.getElementById('evaluation-list');
  container.innerHTML = evalArr.map((item, i) => `
    <div class="list-item-edit eval-item" data-id="${item.id}">
      <div class="grid-2">
        <div class="form-group mb-0">
          <label>النص (التقييم)</label>
          <input type="text" class="form-control eval-text" value="${item.text}">
        </div>
        <div class="form-group mb-0">
          <label>النسبة / الدرجة</label>
          <div style="display: flex; gap: 0.5rem;">
            <input type="text" class="form-control eval-weight" value="${item.weight}">
            <button class="btn delete-eval-btn" style="background: #ef4444; color: white; padding: 0.5rem; border-radius: var(--radius-sm);">حذف</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.delete-eval-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.eval-item').remove();
    });
  });
}

function renderTextPagesEditor(pagesObj) {
  const container = document.getElementById('textpages-list');
  const ids = Object.keys(pagesObj);
  container.innerHTML = ids.map(id => `
    <div class="list-item-edit textpage-item" data-id="${id}">
      <h4 class="mb-3" style="color: var(--primary);">${id === 's1' ? 'غاية التعليم وأهدافه' : id === 's2' ? 'ميثاق وأخلاقيات المهنة' : 'الخاتمة'}</h4>
      <div class="form-group mb-2">
        <label>عنوان الصفحة</label>
        <input type="text" class="form-control tp-title" value="${pagesObj[id].title}">
      </div>
      <div class="form-group mb-0">
        <label>المحتوى النصي (يمكنك استخدام زر Enter لإنشاء فقرات جديدة)</label>
        <textarea class="form-control tp-content" rows="4" style="resize: vertical;">${pagesObj[id].content}</textarea>
      </div>
    </div>
  `).join('');
}

function loadElementEditor(id) {
  const container = document.getElementById('element-editor');
  if (!id) {
    container.style.display = 'none';
    return;
  }

  const element = window.appStore.getData().performanceElements.find(e => e.id === id);
  if (!element) return;

  container.style.display = 'block';
  document.getElementById('elem-title').value = element.title;
  document.getElementById('elem-drive').value = element.driveLink;

  const fieldsCont = document.getElementById('elem-fields');
  fieldsCont.innerHTML = element.fields.map((f, i) => `
    <div class="form-group">
      <input type="text" class="form-control elem-field-val" value="${f}" placeholder="محتوى الخانة ${i + 1}">
    </div>
  `).join('');

  // Store current edited ID globally
  window.currentEditElementId = id;
}

function bindEvents() {
  document.getElementById('save-all-btn').addEventListener('click', saveAllToStore);

  const clearBgBtn = document.getElementById('clear-bg-btn');
  if (clearBgBtn) {
    clearBgBtn.addEventListener('click', () => {
      document.getElementById('set-bg-image').value = '';
    });
  }

  const addEvalBtn = document.getElementById('add-evaluation-btn');
  if (addEvalBtn) {
    addEvalBtn.addEventListener('click', () => {
      const container = document.getElementById('evaluation-list');
      const newId = 'v' + Date.now();
      const div = document.createElement('div');
      div.className = 'list-item-edit eval-item';
      div.dataset.id = newId;
      div.innerHTML = `
        <div class="grid-2">
          <div class="form-group mb-0">
            <label>النص (التقييم)</label>
            <input type="text" class="form-control eval-text" value="">
          </div>
          <div class="form-group mb-0">
            <label>النسبة / الدرجة</label>
            <div style="display: flex; gap: 0.5rem;">
              <input type="text" class="form-control eval-weight" style="flex-grow: 1;" value="">
              <button class="btn delete-eval-btn" style="background: #ef4444; color: white; border-radius: var(--radius-sm); padding: 0.5rem;">حذف</button>
            </div>
          </div>
        </div>
      `;
      container.appendChild(div);
      div.querySelector('.delete-eval-btn').addEventListener('click', (e) => {
        e.target.closest('.eval-item').remove();
      });
    });
  }
}

function saveAllToStore() {
  const btn = document.getElementById('save-all-btn');
  btn.textContent = 'جاري الحفظ...';

  let data = window.appStore.getData();

  // Settings
  data.settings.primaryColor = document.getElementById('set-primary-color').value;
  data.settings.secondaryColor = document.getElementById('set-secondary-color').value;
  data.settings.theme = document.getElementById('set-theme').value;
  data.settings.showAdminCode = document.getElementById('set-show-admin').value === 'true';
  data.settings.backgroundImage = document.getElementById('set-bg-image').value.trim();
  data.settings.bgOpacity = parseFloat(document.getElementById('set-bg-opacity').value);
  data.settings.dataColor = document.getElementById('set-data-color').value;
  data.settings.iconColor = document.getElementById('set-icon-color').value;

  // Home
  data.home.title = document.getElementById('home-title').value;
  data.home.description = document.getElementById('home-desc').value;
  data.home.region = document.getElementById('home-region').value;
  data.home.school = document.getElementById('home-school').value;
  data.home.teacher = document.getElementById('home-teacher').value;
  data.home.principal = document.getElementById('home-principal').value;
  data.home.vision = document.getElementById('home-vision').value;
  data.home.mission = document.getElementById('home-mission').value;
  data.home.teacherMessage = document.getElementById('home-message').value;

  // Personal Info
  const piItems = document.querySelectorAll('#personal-list .list-item-edit');
  piItems.forEach(node => {
    const id = node.dataset.id;
    const label = node.querySelector('.pi-label').value;
    const value = node.querySelector('.pi-value').value;
    const index = data.personalInfo.findIndex(item => item.id === id);
    if (index > -1) {
      data.personalInfo[index].label = label;
      data.personalInfo[index].value = value;
    }
  });

  // Active Element (if any)
  if (window.currentEditElementId) {
    const elementIdx = data.performanceElements.findIndex(e => e.id === window.currentEditElementId);
    if (elementIdx > -1) {
      data.performanceElements[elementIdx].title = document.getElementById('elem-title').value;
      data.performanceElements[elementIdx].driveLink = document.getElementById('elem-drive').value;

      const newFields = Array.from(document.querySelectorAll('.elem-field-val')).map(inp => inp.value);
      data.performanceElements[elementIdx].fields = newFields;
    }
  }

  // Evaluation Items
  const evalNodes = document.querySelectorAll('.eval-item');
  const newEvalItems = [];
  evalNodes.forEach(node => {
    newEvalItems.push({
      id: node.dataset.id,
      text: node.querySelector('.eval-text').value,
      weight: node.querySelector('.eval-weight').value
    });
  });
  data.evaluationItems = newEvalItems;

  // Text Pages Items
  const tpNodes = document.querySelectorAll('.textpage-item');
  if (!data.textPages) data.textPages = {};
  tpNodes.forEach(node => {
    const id = node.dataset.id;
    data.textPages[id] = {
      title: node.querySelector('.tp-title').value,
      content: node.querySelector('.tp-content').value
    };
  });

  window.appStore.save(data);

  // Apply theme immediately
  document.documentElement.style.setProperty('--primary', data.settings.primaryColor);
  document.documentElement.style.setProperty('--secondary', data.settings.secondaryColor);
  document.documentElement.style.setProperty('--text-data', data.settings.dataColor);
  document.documentElement.style.setProperty('--icon-color', data.settings.iconColor);
  if (data.settings.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  // Refresh Select Title if changed
  const sOpts = document.getElementById('elements-select').options;
  for (let i = 0; i < sOpts.length; i++) {
    if (sOpts[i].value === window.currentEditElementId) {
      sOpts[i].text = document.getElementById('elem-title').value;
    }
  }

  setTimeout(() => {
    btn.textContent = 'تم الحفظ بنجاح!';
    btn.classList.add('btn-secondary');
    btn.classList.remove('btn-primary');
    setTimeout(() => {
      btn.textContent = 'حفظ التعديلات';
      btn.classList.remove('btn-secondary');
      btn.classList.add('btn-primary');
    }, 2000);
  }, 500);
}

// Global utilities
window.clearBgImage = function () {
  const input = document.getElementById('set-bg-image');
  if (input) {
    input.value = '';
    // Optional: trigger save or let user click save
  }
};
