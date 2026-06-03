// devStart Logic - Interactive learning platform features

document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupMobileMenu();
    setupThemeToggle();
    setupProgressTracker();
    setupGitSimulator();
});

// Tab Navigation
function setupTabs() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');

    window.switchTab = (tabId) => {
        // Remove active class from all tabs and menu items
        navItems.forEach(item => {
            if (item.getAttribute('data-tab') === tabId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        tabContents.forEach(content => {
            if (content.id === tabId) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });

        // Auto-close sidebar on mobile after click
        const sidebar = document.querySelector('.sidebar');
        if (sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
        }

        // Scroll to top of main content
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

// Mobile Sidebar Menu Toggle
function setupMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.querySelector('.sidebar');

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (sidebar && sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}

// Dark/Light Theme Switching
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            
            const icon = themeToggle.querySelector('i');
            if (body.classList.contains('light-theme')) {
                icon.className = 'fa-solid fa-sun';
            } else {
                icon.className = 'fa-solid fa-moon';
            }
        });
    }
}

// Checklist progress tracker
function setupProgressTracker() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    const progressBar = document.getElementById('learningProgress');
    const progressText = document.querySelector('.progress-text');
    
    // Welcome default is 20%
    const baseProgress = 20;

    function updateProgress() {
        let additionalProgress = 0;
        let checkedCount = 0;

        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                additionalProgress += parseInt(checkbox.getAttribute('data-weight') || '0');
                checkedCount++;
            }
        });

        const totalProgress = Math.min(100, baseProgress + additionalProgress);
        
        if (progressBar) {
            progressBar.style.width = `${totalProgress}%`;
        }
        if (progressText) {
            progressText.textContent = `${totalProgress}% Completado (${checkedCount} tareas hechas)`;
        }
    }

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateProgress);
    });

    updateProgress();
}

// Git Terminal Simulator
function setupGitSimulator() {
    const btnAdd = document.getElementById('btnGitAdd');
    const btnCommit = document.getElementById('btnGitCommit');
    const btnPush = document.getElementById('btnGitPush');
    const consoleLog = document.getElementById('gitConsole');

    if (!btnAdd || !btnCommit || !btnPush || !consoleLog) return;

    let gitState = 'init'; // states: init -> added -> committed -> pushed

    function logToConsole(message, type = 'info') {
        const p = document.createElement('p');
        if (type === 'command') {
            p.innerHTML = `<span class="prompt">$</span> ${message}`;
        } else if (type === 'success') {
            p.style.color = '#10b981';
            p.textContent = message;
        } else {
            p.textContent = message;
        }
        consoleLog.appendChild(p);
        consoleLog.scrollTop = consoleLog.scrollHeight;
    }

    btnAdd.addEventListener('click', () => {
        logToConsole('git add .', 'command');
        setTimeout(() => {
            logToConsole('Archivos agregados al área de preparación (staging area). Ready for commit.');
            btnCommit.removeAttribute('disabled');
            btnAdd.setAttribute('disabled', 'true');
            gitState = 'added';
        }, 300);
    });

    btnCommit.addEventListener('click', () => {
        logToConsole('git commit -m "Mi primer commit"', 'command');
        setTimeout(() => {
            logToConsole('[main (root-commit) a1b2c3d] Mi primer commit', 'success');
            logToConsole(' 3 files changed, 250 insertions(+)');
            logToConsole('Listo para enviar cambios a GitHub (git push).');
            btnPush.removeAttribute('disabled');
            btnCommit.setAttribute('disabled', 'true');
            gitState = 'committed';
        }, 500);
    });

    btnPush.addEventListener('click', () => {
        logToConsole('git push origin main', 'command');
        setTimeout(() => {
            logToConsole('Enumerating objects: 5, done.', 'info');
            logToConsole('Counting objects: 100% (5/5), done.', 'info');
            logToConsole('Writing objects: 100% (5/5), 1.25 KiB | 1.25 MiB/s, done.', 'info');
            logToConsole('To https://github.com/TU_USUARIO/TU_REPOSITORIO.git', 'info');
            logToConsole(' * [new branch]      main -> main', 'success');
            logToConsole('¡Éxito! Tu código está en GitHub y listo para ser desplegado.', 'success');
            
            btnPush.setAttribute('disabled', 'true');
            
            // Reset simulator after 5 seconds
            setTimeout(() => {
                logToConsole('--- Simulador reiniciado ---');
                btnAdd.removeAttribute('disabled');
                gitState = 'init';
            }, 5000);
        }, 1000);
    });
}

// CSS Responsive Simulator resizing
window.resizeSim = (device) => {
    const preview = document.getElementById('simPreview');
    if (!preview) return;

    preview.className = 'sim-preview'; // Reset

    if (device === 'mobile') {
        preview.style.maxWidth = '360px';
        preview.classList.add('mobile');
    } else if (device === 'tablet') {
        preview.style.maxWidth = '600px';
        preview.classList.add('tablet');
    } else {
        preview.style.maxWidth = '100%';
    }
};
