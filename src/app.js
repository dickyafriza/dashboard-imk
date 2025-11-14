class AnomalyDashboard {
    constructor() {
        this.currentUser = this.loadCurrentUser();
        this.currentTab = 'dashboard';
        this.anomalies = [];
        this.users = [];
        this.uploadedFiles = [];
        this.charts = {};
        
        this.init();
    }

    init() {
        // Check authentication
        if (!this.checkAuth()) {
            return;
        }
        
        this.initializeData();
        this.setupEventListeners();
        this.updateTime();
        this.renderCurrentTab();
        this.initializeCharts();
        this.startRealTimeUpdates();
    }

    checkAuth() {
        if (!this.currentUser) {
            window.location.href = 'login.html';
            return false;
        }
        
        // Update user info in header
        this.updateUserInfo();
        return true;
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

    updateUserInfo() {
        const userNameElement = document.querySelector('.user-name');
        const userAvatarElement = document.querySelector('.user-avatar');
        
        if (userNameElement && this.currentUser) {
            userNameElement.textContent = `${this.currentUser.firstName} ${this.currentUser.lastName}`;
        }
        
        if (userAvatarElement && this.currentUser.avatar) {
            userAvatarElement.src = this.currentUser.avatar;
        }
    }

    initializeData() {
        // Initialize anomaly data
        this.anomalies = [
            {
                id: 1,
                timestamp: new Date(Date.now() - 180000),
                system: 'Toko Kue Sari',
                type: 'Suhu Oven Berlebih',
                severity: 'critical',
                description: 'Suhu oven melebihi 200°C, berisiko merusak kualitas kue',
                status: 'pending',
                assignedTo: 'Ibu Rina'
            },
            {
                id: 2,
                timestamp: new Date(Date.now() - 420000),
                system: 'Kerajinan Batik Maju',
                type: 'Kualitas Pewarna Menurun',
                severity: 'warning',
                description: 'Kualitas warna batik tidak konsisten, perlu pengecekan bahan pewarna',
                status: 'investigating',
                assignedTo: 'Pak Joko'
            },
            {
                id: 3,
                timestamp: new Date(Date.now() - 720000),
                system: 'Warung Kopi Lestari',
                type: 'Stok Bahan Baku Menipis',
                severity: 'warning',
                description: 'Stok kopi arabika dan gula pasir di bawah batas minimum',
                status: 'resolved',
                assignedTo: 'Ani'
            },
            {
                id: 4,
                timestamp: new Date(Date.now() - 960000),
                system: 'Pengrajin Anyaman',
                type: 'Kelembaban Ruang Tinggi',
                severity: 'critical',
                description: 'Kelembaban ruang penyimpanan 85%, berisiko merusak bahan anyaman',
                status: 'pending',
                assignedTo: 'Slamet'
            },
            {
                id: 5,
                timestamp: new Date(Date.now() - 1440000),
                system: 'Pabrik Roti Sejahtera',
                type: 'Produktivitas Menurun',
                severity: 'info',
                description: 'Produksi roti harian turun 15% dari target normal',
                status: 'resolved',
                assignedTo: 'Dewi'
            },
            {
                id: 6,
                timestamp: new Date(Date.now() - 1800000),
                system: 'Studio Video Kreatif',
                type: 'Peralatan Overheating',
                severity: 'warning',
                description: 'Kamera dan lighting mengalami overheating setelah 4 jam operasi',
                status: 'investigating',
                assignedTo: 'Agus'
            },
            {
                id: 7,
                timestamp: new Date(Date.now() - 2100000),
                system: 'Toko Kue Sari',
                type: 'Konsumsi Listrik Tinggi',
                severity: 'warning',
                description: 'Penggunaan listrik naik 25% dari bulan sebelumnya',
                status: 'pending',
                assignedTo: 'Ibu Rina'
            },
            {
                id: 8,
                timestamp: new Date(Date.now() - 2700000),
                system: 'Warung Kopi Lestari',
                type: 'Mesin Espresso Error',
                severity: 'critical',
                description: 'Mesin espresso menunjukkan error code E02, tidak dapat beroperasi',
                status: 'resolved',
                assignedTo: 'Ani'
            }
        ];

        // Initialize user data
        this.users = [
            {
                id: 1,
                firstName: 'Rina',
                lastName: 'Sari',
                email: 'rina.sari@tokokue.com',
                role: 'admin',
                department: 'kuliner',
                phone: '+62-812-3456-7890',
                status: 'active',
                lastLogin: new Date(Date.now() - 3600000),
                avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            },
            {
                id: 2,
                firstName: 'Joko',
                lastName: 'Widodo',
                email: 'joko@batikmaju.com',
                role: 'operator',
                department: 'kerajinan',
                phone: '+62-813-2345-6789',
                status: 'active',
                lastLogin: new Date(Date.now() - 1800000),
                avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            },
            {
                id: 3,
                firstName: 'Ani',
                lastName: 'Lestari',
                email: 'ani@warungkopi.com',
                role: 'operator',
                department: 'kuliner',
                phone: '+62-814-3456-7890',
                status: 'active',
                lastLogin: new Date(Date.now() - 7200000),
                avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            },
            {
                id: 4,
                firstName: 'Slamet',
                lastName: 'Riyadi',
                email: 'slamet@anyaman.com',
                role: 'viewer',
                department: 'kerajinan',
                phone: '+62-815-4567-8901',
                status: 'inactive',
                lastLogin: new Date(Date.now() - 86400000),
                avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            },
            {
                id: 5,
                firstName: 'Dewi',
                lastName: 'Sartika',
                email: 'dewi@rotisejahtera.com',
                role: 'admin',
                department: 'industri',
                phone: '+62-816-5678-9012',
                status: 'active',
                lastLogin: new Date(Date.now() - 10800000),
                avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            },
            {
                id: 6,
                firstName: 'Agus',
                lastName: 'Santoso',
                email: 'agus@studiokreatif.com',
                role: 'operator',
                department: 'jasa',
                phone: '+62-817-6789-0123',
                status: 'active',
                lastLogin: new Date(Date.now() - 14400000),
                avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
            }
        ];
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // File upload
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('file-input');

        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        fileInput.addEventListener('change', this.handleFileSelect.bind(this));

        // User management
        document.getElementById('add-user-btn').addEventListener('click', () => {
            this.showUserModal();
        });

        document.getElementById('close-modal').addEventListener('click', () => {
            this.hideUserModal();
        });

        document.getElementById('cancel-btn').addEventListener('click', () => {
            this.hideUserModal();
        });

        document.getElementById('save-user-btn').addEventListener('click', () => {
            this.saveUser();
        });

        // Search and filters
        document.getElementById('user-search').addEventListener('input', (e) => {
            this.filterUsers(e.target.value);
        });

        document.getElementById('role-filter').addEventListener('change', () => {
            this.applyUserFilters();
        });

        document.getElementById('status-filter').addEventListener('change', () => {
            this.applyUserFilters();
        });

        // Anomaly filters
        document.getElementById('apply-filters').addEventListener('click', () => {
            this.applyAnomalyFilters();
        });

        document.getElementById('refresh-anomalies').addEventListener('click', () => {
            this.refreshAnomalies();
        });

        document.getElementById('export-anomalies').addEventListener('click', () => {
            this.exportAnomalies();
        });

        // Data processing
        document.getElementById('process-data').addEventListener('click', () => {
            this.processUploadedData();
        });

        document.getElementById('clear-data').addEventListener('click', () => {
            this.clearUploadedData();
        });

        // User menu
        document.getElementById('user-menu-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleUserMenu();
        });

        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Close user menu when clicking outside
        document.addEventListener('click', () => {
            this.closeUserMenu();
        });

        // Settings and actions
        document.querySelectorAll('.btn-secondary, .btn-warning, .btn-danger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const action = e.currentTarget.textContent.trim();
                this.handleActionButton(action);
            });
        });
    }

    toggleUserMenu() {
        const menu = document.getElementById('user-menu');
        menu.classList.toggle('show');
    }

    closeUserMenu() {
        const menu = document.getElementById('user-menu');
        menu.classList.remove('show');
    }

    logout() {
        // Clear user data
        localStorage.removeItem('currentUser');
        sessionStorage.removeItem('currentUser');
        
        // Redirect to login
        window.location.href = 'login.html';
    }

    switchTab(tabId) {
        this.currentTab = tabId;
        
        // Update nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.tab === tabId) {
                item.classList.add('active');
            }
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabId}-tab`).classList.add('active');

        this.renderCurrentTab();
    }

    renderCurrentTab() {
        switch (this.currentTab) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'anomalies':
                this.renderAnomalies();
                break;
            case 'data-upload':
                // Upload tab is mostly static
                break;
            case 'users':
                this.renderUsers();
                break;
            case 'reports':
                // Reports tab is mostly static
                break;
            case 'settings':
                // Settings tab is mostly static
                break;
        }
    }

    renderDashboard() {
        // Update stats
        const criticalCount = this.anomalies.filter(a => a.severity === 'critical').length;
        const warningCount = this.anomalies.filter(a => a.severity === 'warning').length;
        const systemsCount = [...new Set(this.anomalies.map(a => a.system))].length;
        const activeUsers = this.users.filter(u => u.status === 'active').length;

        document.getElementById('critical-anomalies').textContent = criticalCount;
        document.getElementById('warning-alerts').textContent = warningCount;
        document.getElementById('systems-monitored').textContent = systemsCount;
        document.getElementById('active-users').textContent = activeUsers;

        // Update notification count
        document.getElementById('notification-count').textContent = criticalCount;

        // Render recent anomalies
        const recentAnomalies = document.getElementById('recent-anomalies');
        const criticalAnomalies = this.anomalies
            .filter(a => a.severity === 'critical')
            .slice(0, 5);

        recentAnomalies.innerHTML = criticalAnomalies.map(anomaly => `
            <div class="anomaly-item">
                <div class="anomaly-left">
                    <div class="anomaly-icon">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                    <div class="anomaly-info">
                        <h4>${anomaly.type}</h4>
                        <p>${anomaly.system} • ${anomaly.description}</p>
                    </div>
                </div>
                <div class="anomaly-right">
                    <div class="severity-badge ${anomaly.severity}">
                        ${anomaly.severity.charAt(0).toUpperCase() + anomaly.severity.slice(1)}
                    </div>
                    <p>${anomaly.timestamp.toLocaleTimeString()}</p>
                </div>
            </div>
        `).join('');
    }

    renderAnomalies() {
        const tbody = document.getElementById('anomaly-table-body');
        
        tbody.innerHTML = this.anomalies.map(anomaly => `
            <tr>
                <td>${anomaly.timestamp.toLocaleString()}</td>
                <td>${anomaly.system}</td>
                <td>${anomaly.type}</td>
                <td>
                    <span class="severity-badge ${anomaly.severity}">
                        ${anomaly.severity.charAt(0).toUpperCase() + anomaly.severity.slice(1)}
                    </span>
                </td>
                <td>${anomaly.description}</td>
                <td>
                    <span class="status-badge ${anomaly.status}">
                        ${anomaly.status.charAt(0).toUpperCase() + anomaly.status.slice(1)}
                    </span>
                </td>
                <td>
                    <button class="action-btn" onclick="anomalyDashboard.viewAnomaly(${anomaly.id})">View</button>
                    <button class="action-btn" onclick="anomalyDashboard.editAnomaly(${anomaly.id})">Edit</button>
                    <button class="action-btn danger" onclick="anomalyDashboard.deleteAnomaly(${anomaly.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    renderUsers() {
        const tbody = document.getElementById('user-table-body');
        
        tbody.innerHTML = this.users.map(user => `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <img src="${user.avatar}" alt="${user.firstName}" style="width: 2rem; height: 2rem; border-radius: 50%; object-fit: cover;">
                        <div>
                            <div style="font-weight: 600;">${user.firstName} ${user.lastName}</div>
                        </div>
                    </div>
                </td>
                <td>${user.email}</td>
                <td>
                    <span class="status-badge ${user.role}">
                        ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                </td>
                <td>${user.department.charAt(0).toUpperCase() + user.department.slice(1)}</td>
                <td>${user.lastLogin.toLocaleString()}</td>
                <td>
                    <span class="status-badge ${user.status}">
                        ${user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                </td>
                <td>
                    <button class="action-btn" onclick="anomalyDashboard.editUser(${user.id})">Edit</button>
                    <button class="action-btn danger" onclick="anomalyDashboard.deleteUser(${user.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    // File Upload Handlers
    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        const files = Array.from(e.dataTransfer.files);
        this.processFiles(files);
    }

    handleFileSelect(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
    }

    processFiles(files) {
        const validFiles = files.filter(file => {
            const extension = file.name.split('.').pop().toLowerCase();
            return ['csv', 'xlsx', 'xls'].includes(extension);
        });

        if (validFiles.length === 0) {
            alert('Please select valid CSV or Excel files.');
            return;
        }

        this.showUploadProgress();
        this.uploadFiles(validFiles);
    }

    showUploadProgress() {
        document.getElementById('upload-progress').style.display = 'block';
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    document.getElementById('upload-progress').style.display = 'none';
                    this.showFileList();
                }, 500);
            }
            
            document.getElementById('progress-fill').style.width = `${progress}%`;
            document.querySelector('.progress-percentage').textContent = `${Math.round(progress)}%`;
        }, 200);
    }

    uploadFiles(files) {
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.uploadedFiles.push({
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    data: e.target.result,
                    uploadTime: new Date()
                });
                
                if (this.uploadedFiles.length === files.length) {
                    this.processUploadedFiles();
                }
            };
            
            if (file.name.endsWith('.csv')) {
                reader.readAsText(file);
            } else {
                reader.readAsArrayBuffer(file);
            }
        });
    }

    showFileList() {
        const fileList = document.getElementById('file-list');
        const uploadedFiles = document.getElementById('uploaded-files');
        
        fileList.style.display = 'block';
        
        uploadedFiles.innerHTML = this.uploadedFiles.map(file => `
            <div class="file-item">
                <div class="file-info">
                    <div class="file-icon">
                        <i class="fas fa-file-${file.name.endsWith('.csv') ? 'csv' : 'excel'}"></i>
                    </div>
                    <div class="file-details">
                        <h5>${file.name}</h5>
                        <p>${(file.size / 1024).toFixed(1)} KB • Uploaded ${file.uploadTime.toLocaleTimeString()}</p>
                    </div>
                </div>
                <div class="file-status">Processed</div>
            </div>
        `).join('');
    }

    processUploadedFiles() {
        // Simulate data processing and show preview
        setTimeout(() => {
            this.showDataPreview();
        }, 1000);
    }

    showDataPreview() {
        const preview = document.getElementById('data-preview');
        const table = document.getElementById('preview-table');
        
        preview.style.display = 'block';
        
        // Sample data preview
        const sampleData = [
            ['Waktu', 'Usaha', 'Parameter', 'Nilai', 'Batas', 'Status'],
            ['2024-11-11 10:30:00', 'Toko Kue Sari', 'Suhu Oven', '205°C', '200°C', 'Anomali'],
            ['2024-11-11 10:31:00', 'Kerajinan Batik Maju', 'Kualitas Warna', '7.2', '8.0', 'Warning'],
            ['2024-11-11 10:32:00', 'Warung Kopi Lestari', 'Stok Kopi', '12 kg', '15 kg', 'Warning'],
            ['2024-11-11 10:33:00', 'Pengrajin Anyaman', 'Kelembaban', '85%', '70%', 'Anomali'],
            ['2024-11-11 10:34:00', 'Studio Video Kreatif', 'Suhu Peralatan', '68°C', '60°C', 'Anomali']
        ];
        
        table.innerHTML = `
            <thead>
                <tr>
                    ${sampleData[0].map(header => `<th>${header}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                ${sampleData.slice(1).map(row => `
                    <tr>
                        ${row.map(cell => `<td>${cell}</td>`).join('')}
                    </tr>
                `).join('')}
            </tbody>
        `;
    }

    processUploadedData() {
        alert('Data processing initiated. Anomalies will be analyzed and added to the system.');
        this.clearUploadedData();
    }

    clearUploadedData() {
        this.uploadedFiles = [];
        document.getElementById('file-list').style.display = 'none';
        document.getElementById('data-preview').style.display = 'none';
        document.getElementById('file-input').value = '';
    }

    // User Management
    showUserModal(userId = null) {
        const modal = document.getElementById('user-modal');
        const title = document.getElementById('modal-title');
        
        if (userId) {
            const user = this.users.find(u => u.id === userId);
            title.textContent = 'Edit User';
            this.populateUserForm(user);
        } else {
            title.textContent = 'Add New User';
            this.clearUserForm();
        }
        
        modal.style.display = 'flex';
    }

    hideUserModal() {
        document.getElementById('user-modal').style.display = 'none';
    }

    populateUserForm(user) {
        document.getElementById('first-name').value = user.firstName;
        document.getElementById('last-name').value = user.lastName;
        document.getElementById('email').value = user.email;
        document.getElementById('role').value = user.role;
        document.getElementById('department').value = user.department;
        document.getElementById('phone').value = user.phone;
    }

    clearUserForm() {
        document.getElementById('first-name').value = '';
        document.getElementById('last-name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('role').value = '';
        document.getElementById('department').value = '';
        document.getElementById('phone').value = '';
    }

    saveUser() {
        const formData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            role: document.getElementById('role').value,
            department: document.getElementById('department').value,
            phone: document.getElementById('phone').value
        };

        // Validate form
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.role || !formData.department) {
            alert('Please fill in all required fields.');
            return;
        }

        // Add new user
        const newUser = {
            id: this.users.length + 1,
            ...formData,
            status: 'active',
            lastLogin: new Date(),
            avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face'
        };

        this.users.push(newUser);
        this.hideUserModal();
        this.renderUsers();
        
        alert('User added successfully!');
    }

    editUser(userId) {
        this.showUserModal(userId);
    }

    deleteUser(userId) {
        if (confirm('Are you sure you want to delete this user?')) {
            this.users = this.users.filter(u => u.id !== userId);
            this.renderUsers();
            alert('User deleted successfully!');
        }
    }

    filterUsers(searchTerm) {
        // Implementation for user search filtering
        console.log('Filtering users by:', searchTerm);
    }

    applyUserFilters() {
        // Implementation for user role/status filtering
        console.log('Applying user filters');
    }

    // Anomaly Management
    viewAnomaly(anomalyId) {
        const anomaly = this.anomalies.find(a => a.id === anomalyId);
        alert(`Viewing anomaly: ${anomaly.type}\nSystem: ${anomaly.system}\nDescription: ${anomaly.description}`);
    }

    editAnomaly(anomalyId) {
        alert('Edit anomaly functionality would open a modal here');
    }

    deleteAnomaly(anomalyId) {
        if (confirm('Are you sure you want to delete this anomaly?')) {
            this.anomalies = this.anomalies.filter(a => a.id !== anomalyId);
            this.renderAnomalies();
            this.renderDashboard();
            alert('Anomaly deleted successfully!');
        }
    }

    applyAnomalyFilters() {
        console.log('Applying anomaly filters');
    }

    refreshAnomalies() {
        // Simulate refreshing anomalies
        alert('Refreshing anomaly data...');
        setTimeout(() => {
            this.renderAnomalies();
            this.renderDashboard();
        }, 1000);
    }

    exportAnomalies() {
        // Create CSV content
        const headers = ['Timestamp', 'System', 'Type', 'Severity', 'Description', 'Status', 'Assigned To'];
        const csvContent = [
            headers.join(','),
            ...this.anomalies.map(anomaly => [
                anomaly.timestamp.toISOString(),
                anomaly.system,
                anomaly.type,
                anomaly.severity,
                `"${anomaly.description}"`,
                anomaly.status,
                anomaly.assignedTo
            ].join(','))
        ].join('\n');

        // Download CSV
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `anomalies_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    }

    handleActionButton(action) {
        switch(action) {
            case 'Export Configuration':
                alert('Exporting system configuration...');
                break;
            case 'System Backup':
                alert('Creating system backup...');
                break;
            case 'Reset to Defaults':
                if (confirm('Are you sure you want to reset all settings to defaults?')) {
                    alert('System reset to defaults...');
                }
                break;
            case 'Download PDF':
                alert('Downloading PDF report...');
                break;
            case 'View Details':
                alert('Opening detailed report view...');
                break;
            case 'Generate Report':
                alert('Generating new report...');
                break;
            default:
                console.log('Unknown action:', action);
        }
    }

    initializeCharts() {
        // Anomaly Trend Chart
        const trendCtx = document.getElementById('anomaly-trend-chart');
        if (trendCtx) {
            this.charts.trend = new Chart(trendCtx, {
                type: 'line',
                data: {
                    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                    datasets: [{
                        label: 'Critical',
                        data: [8, 12, 15, 12],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        tension: 0.4
                    }, {
                        label: 'Warning',
                        data: [15, 22, 28, 25],
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.1)',
                        tension: 0.4
                    }, {
                        label: 'Info',
                        data: [25, 30, 35, 32],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#94a3b8'
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: '#334155'
                            }
                        },
                        y: {
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: '#334155'
                            }
                        }
                    }
                }
            });
        }

        // Anomaly Type Chart
        const typeCtx = document.getElementById('anomaly-type-chart');
        if (typeCtx) {
            this.charts.type = new Chart(typeCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Temperature', 'Quality', 'Inventory', 'Maintenance', 'Speed'],
                    datasets: [{
                        data: [30, 25, 20, 15, 10],
                        backgroundColor: [
                            '#ef4444',
                            '#f59e0b',
                            '#3b82f6',
                            '#10b981',
                            '#8b5cf6'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#94a3b8',
                                padding: 20
                            }
                        }
                    }
                }
            });
        }
    }

    updateTime() {
        const updateClock = () => {
            const now = new Date();
            document.getElementById('current-time').textContent = now.toLocaleTimeString();
            document.getElementById('current-date').textContent = now.toLocaleDateString();
        };

        updateClock();
        setInterval(updateClock, 1000);
    }

    startRealTimeUpdates() {
        // Simulate real-time anomaly updates
        setInterval(() => {
            if (Math.random() > 0.95) { // 5% chance of new anomaly
                const systems = ['Production Line A', 'Production Line B', 'Quality Control', 'Inventory System', 'Maintenance'];
                const types = ['Temperature Spike', 'Speed Deviation', 'Quality Issue', 'Stock Alert', 'Equipment Fault'];
                const severities = ['critical', 'warning', 'info'];
                
                const newAnomaly = {
                    id: this.anomalies.length + 1,
                    timestamp: new Date(),
                    system: systems[Math.floor(Math.random() * systems.length)],
                    type: types[Math.floor(Math.random() * types.length)],
                    severity: severities[Math.floor(Math.random() * severities.length)],
                    description: 'Automatically detected anomaly',
                    status: 'pending',
                    assignedTo: 'System'
                };
                
                this.anomalies.unshift(newAnomaly);
                
                if (this.currentTab === 'dashboard') {
                    this.renderDashboard();
                } else if (this.currentTab === 'anomalies') {
                    this.renderAnomalies();
                }
            }
        }, 10000); // Check every 10 seconds
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.anomalyDashboard = new AnomalyDashboard();
});