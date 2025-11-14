class AuthSystem {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.loadCurrentUser();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthStatus();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Form submissions
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin(e);
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister(e);
        });

        // Password validation
        document.getElementById('register-confirm-password').addEventListener('input', (e) => {
            this.validatePasswordMatch();
        });

        document.getElementById('register-password').addEventListener('input', (e) => {
            this.validatePasswordMatch();
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            }
        });

        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        document.getElementById(`${tabName}-form`).classList.add('active');
    }

    handleLogin(e) {
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const rememberMe = document.getElementById('remember-me').checked;

        // Clear previous messages
        this.clearMessages();

        // Validate input
        if (!email || !password) {
            this.showError('Harap isi semua field yang diperlukan.');
            return;
        }

        // Check credentials
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.loginUser(user, rememberMe);
        } else {
            this.showError('Email atau password tidak valid.');
        }
    }

    handleRegister(e) {
        const formData = new FormData(e.target);
        const userData = {
            firstName: formData.get('firstname'),
            lastName: formData.get('lastname'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            business: formData.get('business'),
            role: formData.get('role'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword')
        };

        // Clear previous messages
        this.clearMessages();

        // Validate input
        if (!this.validateRegistration(userData)) {
            return;
        }

        // Check if user already exists
        if (this.users.find(u => u.email === userData.email)) {
            this.showError('Email sudah terdaftar. Silakan gunakan email lain.');
            return;
        }

        // Create new user
        const newUser = {
            id: this.users.length + 1,
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone,
            business: userData.business,
            role: userData.role,
            password: userData.password,
            status: 'active',
            createdAt: new Date(),
            avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
        };

        this.users.push(newUser);
        this.saveUsers();

        this.showSuccess('Registrasi berhasil! Silakan login dengan akun Anda.');
        
        // Switch to login tab after successful registration
        setTimeout(() => {
            this.switchTab('login');
            document.getElementById('login-email').value = userData.email;
        }, 2000);
    }

    validateRegistration(userData) {
        // Check required fields
        const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'business', 'role', 'password', 'confirmPassword'];
        for (let field of requiredFields) {
            if (!userData[field]) {
                this.showError('Harap isi semua field yang diperlukan.');
                return false;
            }
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            this.showError('Format email tidak valid.');
            return false;
        }

        // Validate phone format
        const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
        if (!phoneRegex.test(userData.phone.replace(/[-\s]/g, ''))) {
            this.showError('Format nomor telepon tidak valid. Gunakan format Indonesia.');
            return false;
        }

        // Validate password length
        if (userData.password.length < 6) {
            this.showError('Password harus minimal 6 karakter.');
            return false;
        }

        // Validate password match
        if (userData.password !== userData.confirmPassword) {
            this.showError('Konfirmasi password tidak cocok.');
            return false;
        }

        // Check terms agreement
        if (!document.getElementById('agree-terms').checked) {
            this.showError('Anda harus menyetujui syarat dan ketentuan.');
            return false;
        }

        return true;
    }

    validatePasswordMatch() {
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        const confirmInput = document.getElementById('register-confirm-password');

        if (confirmPassword && password !== confirmPassword) {
            confirmInput.style.borderColor = '#ef4444';
        } else {
            confirmInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        }
    }

    loginUser(user, rememberMe) {
        this.currentUser = user;
        
        // Save to localStorage or sessionStorage
        if (rememberMe) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
        }

        this.showSuccess('Login berhasil! Mengalihkan ke dashboard...');

        // Redirect to dashboard after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }

    loadUsers() {
        const defaultUsers = [
            {
                id: 1,
                firstName: 'Admin',
                lastName: 'System',
                email: 'admin@imk.com',
                phone: '+62-812-0000-0001',
                business: 'sistem',
                role: 'admin',
                password: 'admin123',
                status: 'active',
                createdAt: new Date(),
                avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            },
            {
                id: 2,
                firstName: 'Operator',
                lastName: 'Demo',
                email: 'operator@imk.com',
                phone: '+62-812-0000-0002',
                business: 'kuliner',
                role: 'operator',
                password: 'operator123',
                status: 'active',
                createdAt: new Date(),
                avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            }
        ];

        const savedUsers = localStorage.getItem('imk_users');
        return savedUsers ? JSON.parse(savedUsers) : defaultUsers;
    }

    saveUsers() {
        localStorage.setItem('imk_users', JSON.stringify(this.users));
    }

    loadCurrentUser() {
        const localUser = localStorage.getItem('currentUser');
        const sessionUser = sessionStorage.getItem('currentUser');
        
        if (localUser) {
            return JSON.parse(localUser);
        } else if (sessionUser) {
            return JSON.parse(sessionUser);
        }
        
        return null;
    }

    checkAuthStatus() {
        // If user is already logged in, redirect to dashboard
        if (this.currentUser) {
            window.location.href = 'index.html';
        }
    }

    showError(message) {
        this.clearMessages();
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        const activeForm = document.querySelector('.auth-form.active');
        activeForm.insertBefore(errorDiv, activeForm.firstChild);
    }

    showSuccess(message) {
        this.clearMessages();
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        
        const activeForm = document.querySelector('.auth-form.active');
        activeForm.insertBefore(successDiv, activeForm.firstChild);
    }

    clearMessages() {
        document.querySelectorAll('.error-message, .success-message').forEach(msg => {
            msg.remove();
        });
    }
}

// Utility functions
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        button.className = 'fas fa-eye';
    }
}

function fillDemoAccount(type) {
    if (type === 'admin') {
        document.getElementById('login-email').value = 'admin@imk.com';
        document.getElementById('login-password').value = 'admin123';
    } else if (type === 'operator') {
        document.getElementById('login-email').value = 'operator@imk.com';
        document.getElementById('login-password').value = 'operator123';
    }
}

// Initialize auth system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authSystem = new AuthSystem();
});