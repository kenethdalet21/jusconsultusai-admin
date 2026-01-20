// JusConsultus AI Admin - Main JavaScript

// ============================================
// ADMIN USERS DATABASE (Demo)
// ============================================
const ADMIN_CREDENTIALS = {
  'admin': { password: 'ChangeMe123!', name: 'Administrator', role: 'Super Admin' }
};

// ============================================
// AUTHENTICATION
// ============================================
function checkAdminAuth() {
  const admin = localStorage.getItem('jusconsultus_admin');
  if (!admin) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function getAdminUser() {
  const data = localStorage.getItem('jusconsultus_admin');
  return data ? JSON.parse(data) : null;
}

function handleAdminLogin(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('error-message');
  
  if (errorDiv) errorDiv.style.display = 'none';
  
  const admin = ADMIN_CREDENTIALS[username];
  
  if (admin && admin.password === password) {
    localStorage.setItem('jusconsultus_admin', JSON.stringify({
      username,
      name: admin.name,
      role: admin.role,
      loginTime: new Date().toISOString()
    }));
    window.location.href = 'dashboard.html';
    return;
  }
  
  if (errorDiv) {
    errorDiv.textContent = 'Invalid username or password';
    errorDiv.style.display = 'flex';
  }
}

function handleAdminLogout() {
  localStorage.removeItem('jusconsultus_admin');
  window.location.href = 'login.html';
}

// ============================================
// THEME MANAGEMENT
// ============================================
function initAdminTheme() {
  const savedTheme = localStorage.getItem('admin_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    updateThemeIcons(true);
  } else {
    document.documentElement.classList.remove('dark');
    updateThemeIcons(false);
  }
}

function toggleAdminTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('admin_theme', isDark ? 'dark' : 'light');
  updateThemeIcons(isDark);
}

function updateThemeIcons(isDark) {
  const sunIcons = document.querySelectorAll('.sun-icon');
  const moonIcons = document.querySelectorAll('.moon-icon');
  
  sunIcons.forEach(icon => icon.style.display = isDark ? 'none' : 'block');
  moonIcons.forEach(icon => icon.style.display = isDark ? 'block' : 'none');
}

// ============================================
// MOBILE MENU
// ============================================
function toggleMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const backdrop = document.querySelector('.sidebar-backdrop');
  
  if (sidebar) sidebar.classList.toggle('active');
  if (backdrop) backdrop.classList.toggle('active');
}

function closeMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const backdrop = document.querySelector('.sidebar-backdrop');
  
  if (sidebar) sidebar.classList.remove('active');
  if (backdrop) backdrop.classList.remove('active');
}

// ============================================
// MODAL MANAGEMENT
// ============================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// ============================================
// TABS MANAGEMENT
// ============================================
function switchTab(tabName, containerId) {
  const container = document.getElementById(containerId) || document;
  
  // Update tab buttons
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  
  // Update tab content
  container.querySelectorAll('.tab-content').forEach(content => {
    content.classList.toggle('active', content.id === `${tabName}-tab`);
  });
}

// ============================================
// DATA MANAGEMENT (localStorage)
// ============================================
const STORAGE_KEYS = {
  USERS: 'admin_users',
  PAYMENTS: 'admin_payments',
  SUBSCRIPTIONS: 'admin_subscriptions',
  DOCUMENTS: 'admin_documents',
  STATS: 'admin_stats',
  SITE_CONTENT: 'admin_site_content'
};

function getStorageData(key, defaultValue = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error('Storage read error:', e);
    return defaultValue;
  }
}

function setStorageData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('Storage write error:', e);
    return false;
  }
}

// ============================================
// USER MANAGEMENT
// ============================================
function getUsers() {
  return getStorageData(STORAGE_KEYS.USERS, getDemoUsers());
}

function updateUser(userId, updates) {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    setStorageData(STORAGE_KEYS.USERS, users);
    return users[index];
  }
  return null;
}

function getDemoUsers() {
  return [
    {
      id: '1',
      name: 'Maria Santos',
      email: 'maria.santos@example.com',
      profession: 'Lawyer',
      plan: 'pro',
      status: 'active',
      queriesUsed: 245,
      queriesLimit: 999,
      joinedDate: '2024-06-15',
      lastActive: '2026-01-20'
    },
    {
      id: '2',
      name: 'Juan Dela Cruz',
      email: 'juan.delacruz@example.com',
      profession: 'Law Student',
      plan: 'free',
      status: 'active',
      queriesUsed: 28,
      queriesLimit: 35,
      joinedDate: '2024-08-01',
      lastActive: '2026-01-19'
    },
    {
      id: '3',
      name: 'Ana Reyes',
      email: 'ana.reyes@example.com',
      profession: 'Paralegal',
      plan: 'pro',
      status: 'active',
      queriesUsed: 156,
      queriesLimit: 999,
      joinedDate: '2024-09-10',
      lastActive: '2026-01-20'
    },
    {
      id: '4',
      name: 'Pedro Garcia',
      email: 'pedro.garcia@example.com',
      profession: 'Legal Researcher',
      plan: 'free',
      status: 'inactive',
      queriesUsed: 35,
      queriesLimit: 35,
      joinedDate: '2024-07-22',
      lastActive: '2025-12-15'
    },
    {
      id: '5',
      name: 'Carmen Lopez',
      email: 'carmen.lopez@example.com',
      profession: 'Judge',
      plan: 'pro',
      status: 'active',
      queriesUsed: 412,
      queriesLimit: 999,
      joinedDate: '2024-05-01',
      lastActive: '2026-01-20'
    }
  ];
}

// ============================================
// PAYMENTS MANAGEMENT
// ============================================
function getPayments() {
  return getStorageData(STORAGE_KEYS.PAYMENTS, getDemoPayments());
}

function getDemoPayments() {
  return [
    { id: 'PAY-001', userId: '1', userName: 'Maria Santos', amount: 999, plan: 'pro', status: 'completed', date: '2026-01-15', method: 'GCash' },
    { id: 'PAY-002', userId: '3', userName: 'Ana Reyes', amount: 999, plan: 'pro', status: 'completed', date: '2026-01-10', method: 'Maya' },
    { id: 'PAY-003', userId: '5', userName: 'Carmen Lopez', amount: 999, plan: 'pro', status: 'completed', date: '2026-01-05', method: 'Credit Card' },
    { id: 'PAY-004', userId: '2', userName: 'Juan Dela Cruz', amount: 999, plan: 'pro', status: 'pending', date: '2026-01-20', method: 'GCash' }
  ];
}

// ============================================
// SUBSCRIPTIONS MANAGEMENT
// ============================================
function getSubscriptions() {
  return getStorageData(STORAGE_KEYS.SUBSCRIPTIONS, getDemoSubscriptions());
}

function updateSubscription(subId, updates) {
  const subs = getSubscriptions();
  const index = subs.findIndex(s => s.id === subId);
  if (index !== -1) {
    subs[index] = { ...subs[index], ...updates };
    setStorageData(STORAGE_KEYS.SUBSCRIPTIONS, subs);
    return subs[index];
  }
  return null;
}

function getDemoSubscriptions() {
  return [
    { id: 'SUB-001', userId: '1', userName: 'Maria Santos', plan: 'pro', status: 'active', startDate: '2024-06-15', endDate: '2026-06-15', autoRenew: true },
    { id: 'SUB-002', userId: '2', userName: 'Juan Dela Cruz', plan: 'free', status: 'active', startDate: '2024-08-01', endDate: '2027-08-01', autoRenew: false },
    { id: 'SUB-003', userId: '3', userName: 'Ana Reyes', plan: 'pro', status: 'active', startDate: '2024-09-10', endDate: '2026-09-10', autoRenew: true },
    { id: 'SUB-004', userId: '4', userName: 'Pedro Garcia', plan: 'free', status: 'expired', startDate: '2024-07-22', endDate: '2025-07-22', autoRenew: false },
    { id: 'SUB-005', userId: '5', userName: 'Carmen Lopez', plan: 'pro', status: 'active', startDate: '2024-05-01', endDate: '2026-05-01', autoRenew: true }
  ];
}

// ============================================
// DOCUMENTS MANAGEMENT
// ============================================
function getDocuments() {
  return getStorageData(STORAGE_KEYS.DOCUMENTS, getDemoDocuments());
}

function addDocument(doc) {
  const docs = getDocuments();
  const newDoc = {
    id: generateId(),
    ...doc,
    uploadDate: new Date().toISOString()
  };
  docs.push(newDoc);
  setStorageData(STORAGE_KEYS.DOCUMENTS, docs);
  return newDoc;
}

function updateDocument(docId, updates) {
  const docs = getDocuments();
  const index = docs.findIndex(d => d.id === docId);
  if (index !== -1) {
    docs[index] = { ...docs[index], ...updates };
    setStorageData(STORAGE_KEYS.DOCUMENTS, docs);
    return docs[index];
  }
  return null;
}

function deleteDocument(docId) {
  const docs = getDocuments();
  const filtered = docs.filter(d => d.id !== docId);
  setStorageData(STORAGE_KEYS.DOCUMENTS, filtered);
}

function getDemoDocuments() {
  return [
    { id: 'RA11232', title: 'Republic Act No. 11232 - Revised Corporation Code', category: 'laws', size: 245000, status: 'published', dateAdded: '2025-12-01' },
    { id: 'AM-19-10-20-SC', title: 'A.M. No. 19-10-20-SC - Rules on Electronic Evidence', category: 'jurisprudence', size: 180000, status: 'published', dateAdded: '2025-11-15' },
    { id: 'EO12-2024', title: 'Executive Order No. 12 - Reorganization of Government Agencies', category: 'executive', size: 95000, status: 'draft', dateAdded: '2026-01-10' }
  ];
}

// ============================================
// SITE CONTENT MANAGEMENT
// ============================================
function getSiteContent() {
  return getStorageData(STORAGE_KEYS.SITE_CONTENT, getDemoSiteContent());
}

function updateSiteContent(updates) {
  const content = getSiteContent();
  const updated = { ...content, ...updates };
  setStorageData(STORAGE_KEYS.SITE_CONTENT, updated);
  return updated;
}

function getDemoSiteContent() {
  return {
    hero: {
      title: 'Your AI-Powered Legal Assistant',
      subtitle: 'Access Philippine laws, jurisprudence, and legal documents with AI assistance',
      ctaPrimary: 'Get Started',
      ctaSecondary: 'Learn More'
    },
    features: {
      title: 'Powerful Features',
      description: 'Everything you need for legal research and document generation',
      items: [
        { id: 1, title: 'AI-Powered Search', description: 'Find relevant laws and cases instantly with natural language queries' },
        { id: 2, title: 'Comprehensive Legal Database', description: 'Access Philippine laws, jurisprudence, and executive issuances' },
        { id: 3, title: 'Document Generation', description: 'Create legal documents with AI-assisted templates' }
      ]
    },
    pricing: {
      title: 'Simple, Transparent Pricing',
      plans: [
        { id: 1, name: 'Free', price: 0, features: ['5 queries per day', 'Basic legal search', 'Limited document access'] },
        { id: 2, name: 'Pro', price: 999, features: ['Unlimited queries', 'Advanced AI search', 'Full database access', 'Document generation', 'Priority support'] }
      ]
    },
    about: {
      title: 'About JusConsultus AI',
      description: 'JusConsultus AI is a cutting-edge legal technology platform designed to make Philippine legal research accessible, efficient, and accurate.',
      mission: 'To democratize access to legal information and empower legal professionals with AI-driven tools.'
    },
    cta: {
      title: 'Ready to transform your legal research?',
      description: 'Join thousands of legal professionals using JusConsultus AI for faster, more accurate legal research.',
      button: 'Start Free Trial'
    },
    footer: {
      copyright: '© 2025 JusConsultus AI. All rights reserved.',
      email: 'support@jusconsultus.ai',
      phone: '+63 2 1234 5678',
      address: 'Manila, Philippines'
    }
  };
}

// ============================================
// STATS MANAGEMENT
// ============================================
function getStats() {
  const users = getUsers();
  const payments = getPayments();
  const documents = getDocuments();
  const subscriptions = getSubscriptions();
  
  const activeUsers = users.filter(u => u.status === 'active').length;
  const proUsers = users.filter(u => u.plan === 'pro').length;
  const freeUsers = users.filter(u => u.plan === 'free').length;
  const monthlyRevenue = proUsers * 999;
  const totalQueries = users.reduce((sum, u) => sum + u.queriesUsed, 0);
  
  return {
    totalUsers: users.length,
    activeUsers,
    proUsers,
    freeUsers,
    monthlyRevenue,
    totalDocuments: documents.length,
    totalQueries,
    userGrowthPercent: 12.5,
    revenueGrowthPercent: 8.3
  };
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function formatCurrency(amount) {
  return '₱' + amount.toLocaleString();
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info', duration = 3000) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">&times;</button>
  `;
  
  if (!document.querySelector('#toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      .toast {
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
      .toast-info { background: var(--primary-600); color: white; }
      .toast-success { background: var(--green-600); color: white; }
      .toast-error { background: var(--red-600); color: white; }
      .toast button { background: none; border: none; color: inherit; cursor: pointer; font-size: 18px; padding: 0; }
      @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  initAdminTheme();
  
  // Update admin info in header
  const admin = getAdminUser();
  if (admin) {
    const nameEl = document.querySelector('.admin-name');
    const roleEl = document.querySelector('.admin-role');
    const avatarEl = document.querySelector('.avatar');
    
    if (nameEl) nameEl.textContent = admin.name;
    if (roleEl) roleEl.textContent = admin.role;
    if (avatarEl) avatarEl.textContent = admin.name.charAt(0).toUpperCase();
  }
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(e) {
  const sidebar = document.querySelector('.sidebar');
  const backdrop = document.querySelector('.sidebar-backdrop');
  
  if (backdrop && backdrop.classList.contains('active')) {
    if (!sidebar.contains(e.target)) {
      closeMobileSidebar();
    }
  }
});

// Handle Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeMobileSidebar();
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }
});
