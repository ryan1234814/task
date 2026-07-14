/* ============================================================
   EduManage Pro — Application JavaScript
   ============================================================ */

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function () {
    initDate();
    initNavigation();
    initTabs();
    initModals();
    initCharts();
    initMobileMenu();
    initToast();
    initAttendanceToggles();
    initComposeButtons();
});

// ===== Current Date =====
function initDate() {
    const now = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    const dateEl = document.getElementById('headerDate');
    if (dateEl) {
        dateEl.textContent = now.toLocaleDateString('en-US', options);
    }
}

// ===== Navigation / Section Switching =====
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-section]');
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = this.dataset.section;
            showSection(sectionId);
        });
    });
}

window.showSection = function (sectionId) {
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
    if (navItem) navItem.classList.add('active');

    // Update sections
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    const targetSection = document.getElementById(`section-${sectionId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Close mobile sidebar
    const sidebar = document.getElementById('sidebar');
    if (sidebar && window.innerWidth <= 768) {
        sidebar.classList.remove('open');
    }

    // Re-render charts if needed (Chart.js bug with hidden canvas)
    setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
    }, 100);
};

// ===== Tabs =====
function initTabs() {
    document.querySelectorAll('.tabs').forEach(tabGroup => {
        const tabs = tabGroup.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', function () {
                const tabId = this.dataset.tab;
                // Deactivate all tabs in group
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                // Find parent section for scoping
                const section = this.closest('.content-section');
                if (section) {
                    section.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
                    const targetContent = section.querySelector(`#${tabId}`);
                    if (targetContent) targetContent.classList.add('active');
                }
            });
        });
    });
}

// ===== Modals =====
function initModals() {
    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function (e) {
            if (e.target === this) {
                this.classList.remove('open');
            }
        });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
        }
    });
}

window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('open');
    }
};

window.closeModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('open');
    }
};

// Close all modals (available for future use)
window.closeAllModals = function () {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
        m.classList.remove('open');
    });
};

// ===== Mobile Menu =====
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', function () {
            sidebar.classList.toggle('open');
        });
    }
}

// ===== Toast Notifications =====
function initToast() {
    // Toast is ready for use
}

window.showToast = function (message) {
    const toast = document.getElementById('successToast');
    const toastMsg = document.getElementById('toastMessage');
    if (toast && toastMsg) {
        toastMsg.textContent = message || 'Action completed successfully!';
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
};

// ===== Attendance Toggles (in modals) =====
function initAttendanceToggles() {
    document.querySelectorAll('.att-toggle').forEach(toggle => {
        const opts = toggle.querySelectorAll('.att-opt');
        opts.forEach(opt => {
            opt.addEventListener('click', function () {
                opts.forEach(o => o.classList.remove('active'));
                this.classList.add('active');
            });
        });
    });
}

// ===== Compose Buttons =====
function initComposeButtons() {
    document.querySelectorAll('.compose-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const parent = this.closest('.compose-type');
            if (parent) {
                parent.querySelectorAll('.compose-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// ===== Charts =====
let chartInitAttempts = 0;
const MAX_CHART_RETRIES = 10;

function initCharts() {
    // Only initialize if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        chartInitAttempts++;
        if (chartInitAttempts < MAX_CHART_RETRIES) {
            setTimeout(initCharts, 500);
        }
        return;
    }

    createEnrollmentChart();
    createBatchChart();
    createAttendanceTrendChart();
    createTestPerformanceChart();
}

// Color palette
const chartColors = {
    primary: '#4f46e5',
    primaryLight: '#818cf8',
    primaryBg: 'rgba(79,70,229,0.1)',
    success: '#10b981',
    successBg: 'rgba(16,185,129,0.1)',
    warning: '#f59e0b',
    warningBg: 'rgba(245,158,11,0.1)',
    danger: '#ef4444',
    dangerBg: 'rgba(239,68,68,0.1)',
    accent: '#8b5cf6',
    accentBg: 'rgba(139,92,246,0.1)',
    secondary: '#0ea5e9',
    secondaryBg: 'rgba(14,165,233,0.1)',
};

function createEnrollmentChart() {
    const canvas = document.getElementById('enrollmentChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'New Enrollments',
                data: [45, 52, 68, 74, 82, 91, 78, 85, 72, 64, 58, 48],
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryBg,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                borderWidth: 2,
            }, {
                label: 'Total Active',
                data: [320, 372, 440, 514, 596, 687, 765, 850, 922, 986, 1044, 1092],
                borderColor: chartColors.success,
                backgroundColor: chartColors.successBg,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: chartColors.success,
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        boxWidth: 12,
                        padding: 16,
                        font: { size: 11, family: 'Inter' },
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleFont: { size: 12 },
                    bodyFont: { size: 11 },
                    cornerRadius: 8,
                    padding: 12,
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 10, family: 'Inter' }, color: '#94a3b8' }
                },
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: { font: { size: 10, family: 'Inter' }, color: '#94a3b8' }
                }
            }
        }
    });
}

function createBatchChart() {
    const canvas = document.getElementById('batchChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['JEE Advanced', 'NEET UG', 'Foundation', 'CBSE Board'],
            datasets: [{
                data: [35, 30, 20, 15],
                backgroundColor: [
                    chartColors.primary,
                    chartColors.success,
                    chartColors.warning,
                    chartColors.secondary,
                ],
                borderColor: 'white',
                borderWidth: 3,
                hoverOffset: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        boxWidth: 10,
                        padding: 14,
                        font: { size: 10, family: 'Inter' },
                        usePointStyle: true,
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleFont: { size: 12 },
                    bodyFont: { size: 11 },
                    cornerRadius: 8,
                    padding: 12,
                    callbacks: {
                        label: function (context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

function createAttendanceTrendChart() {
    const canvas = document.getElementById('attendanceTrendChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
            datasets: [{
                label: 'Attendance %',
                data: [88, 91, 85, 92, 89, 94, 87, 91],
                backgroundColor: function (context) {
                    const value = context.dataset.data[context.dataIndex];
                    if (value >= 90) return chartColors.successBg;
                    if (value >= 80) return chartColors.warningBg;
                    return chartColors.dangerBg;
                },
                borderColor: function (context) {
                    const value = context.dataset.data[context.dataIndex];
                    if (value >= 90) return chartColors.success;
                    if (value >= 80) return chartColors.warning;
                    return chartColors.danger;
                },
                borderWidth: 2,
                borderRadius: 4,
                barPercentage: 0.6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleFont: { size: 12 },
                    bodyFont: { size: 11 },
                    cornerRadius: 8,
                    padding: 12,
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 10, family: 'Inter' }, color: '#94a3b8' }
                },
                y: {
                    min: 60,
                    max: 100,
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: {
                        font: { size: 10, family: 'Inter' },
                        color: '#94a3b8',
                        callback: function (value) { return value + '%'; }
                    }
                }
            }
        }
    });
}

function createTestPerformanceChart() {
    const canvas = document.getElementById('testPerformanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Aptitude'],
            datasets: [{
                label: 'Batch A1',
                data: [78, 72, 85, 65, 70, 80],
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryBg,
                borderWidth: 2,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 5,
            }, {
                label: 'Batch B1',
                data: [82, 88, 70, 90, 75, 68],
                borderColor: chartColors.success,
                backgroundColor: chartColors.successBg,
                borderWidth: 2,
                pointBackgroundColor: chartColors.success,
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 5,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        boxWidth: 12,
                        padding: 16,
                        font: { size: 11, family: 'Inter' },
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleFont: { size: 12 },
                    bodyFont: { size: 11 },
                    cornerRadius: 8,
                    padding: 12,
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        font: { size: 9, family: 'Inter' },
                        color: '#94a3b8',
                    },
                    grid: { color: 'rgba(0,0,0,0.06)' },
                    angleLines: { color: 'rgba(0,0,0,0.06)' },
                    pointLabels: {
                        font: { size: 10, family: 'Inter' },
                        color: '#475569',
                    }
                }
            }
        }
    });
}

// ===== Global Search =====
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    showToast(`Searching for "${query}"...`);
                }
            }
        });
    }
});

// ===== Material Categories =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.mat-cat').forEach(btn => {
        btn.addEventListener('click', function () {
            const parent = this.closest('.materials-categories');
            if (parent) {
                parent.querySelectorAll('.mat-cat').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                showToast(`Filtered: ${this.textContent}`);
            }
        });
    });
});

// ===== Export Report =====
window.exportReport = function () {
    showToast('📊 Report exported as PDF successfully!');
};

// ===== Mark All Present (Attendance cards) =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.batch-att-card .btn-sm').forEach(btn => {
        btn.addEventListener('click', function () {
            const card = this.closest('.batch-att-card');
            if (card) {
                const absentees = card.querySelectorAll('.att-student.absent, .att-student.leave');
                absentees.forEach(a => {
                    a.classList.remove('absent', 'leave');
                    a.classList.add('present');
                    a.innerHTML = '<i class="fas fa-check-circle"></i> ' + a.textContent.trim();
                });
                const header = card.querySelector('.att-percent');
                if (header) {
                    header.textContent = '100%';
                    header.className = 'att-percent high';
                }
                showToast('✅ All students marked present!');
            }
        });
    });
});

// ===== Timetable Navigation =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.tt-nav .btn-icon').forEach(btn => {
        btn.addEventListener('click', function () {
            const isLeft = this.querySelector('.fa-chevron-left');
            const heading = this.closest('.tt-nav').querySelector('h3');
            if (heading) {
                const match = heading.textContent.match(/Week (\d+)/);
                if (match) {
                    let week = parseInt(match[1]);
                    week = isLeft ? week - 1 : week + 1;
                    heading.innerHTML = `<i class="fas fa-calendar-week"></i> Week ${week} — Apr 14–19, 2026`;
                }
            }
        });
    });
});

// ===== TT View Toggle =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.tt-view').forEach(btn => {
        btn.addEventListener('click', function () {
            const parent = this.closest('.tt-view-options');
            if (parent) {
                parent.querySelectorAll('.tt-view').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
});

// ===== Modal Form Submissions (Demo) =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.modal-footer .btn-primary').forEach(btn => {
        btn.addEventListener('click', function () {
            const modal = this.closest('.modal-overlay');
            if (modal) {
                // Get the modal title for context
                const title = modal.querySelector('.modal-header h2');
                const action = title ? title.textContent.trim() : 'Action';
                closeModal(modal.id);
                showToast(`✅ ${action} completed successfully!`);
            }
        });
    });
});

// ===== Initialize attendance date input to today =====
document.addEventListener('DOMContentLoaded', function () {
    const dateInput = document.querySelector('#markAttendanceModal input[type="date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }
});

// ===== Handle window resize for charts =====
let resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
    }, 250);
});

// ===== Prevent body scroll when modal is open =====
const modalObserver = new MutationObserver(function () {
    const hasOpenModal = document.querySelector('.modal-overlay.open');
    document.body.style.overflow = hasOpenModal ? 'hidden' : '';
});
document.querySelectorAll('.modal-overlay').forEach(m => {
    modalObserver.observe(m, { attributes: true, attributeFilter: ['class'] });
});

console.log('%c🏫 EduManage Pro Platform', 'font-size:24px; font-weight:bold; color:#4f46e5;');
console.log('%cEducational Management System — All features loaded successfully!', 'font-size:14px; color:#64748b;');
