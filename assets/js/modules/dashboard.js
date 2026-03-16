// Dashboard Module
class DashboardManager {
    constructor() {
        this.charts = {};
        this.init();
    }

    init() {
        this.initSidebar();
        this.initCharts();
        this.initStats();
        this.initQuickActions();
        this.initRealTimeUpdates();
    }

    initSidebar() {
        const sidebarToggle = document.getElementById('sidebarToggle');
        const dashboardSidebar = document.querySelector('.dashboard-sidebar');

        if (sidebarToggle && dashboardSidebar) {
            sidebarToggle.addEventListener('click', () => {
                dashboardSidebar.classList.toggle('active');
                document.querySelector('.dashboard-main').classList.toggle('sidebar-collapsed');
            });
        }
    }

    initCharts() {
        this.charts.revenue = this.createRevenueChart();
        this.charts.performance = this.createPerformanceChart();
        this.charts.activity = this.createActivityChart();
        this.charts.automation = this.createAutomationChart();

        this.initChartControls();
    }

    initStats() {
        this.animateStats();
    }

    initQuickActions() {
        document.querySelectorAll('.action-btn').forEach(button => {
            button.addEventListener('click', () => {
                const action = button.querySelector('span').textContent;
                this.showActionToast(action);
            });
        });
    }

    initRealTimeUpdates() {
        setInterval(() => this.updateLiveStats(), 30000);
        setInterval(() => this.updateLiveCharts(), 60000);
    }

    // Chart creation methods
    createRevenueChart() {
        const ctx = document.getElementById('revenueChart')?.getContext('2d');
        if (!ctx) return null;

        return new Chart(ctx, {
            type: 'line',
            data: { /* chart data */ },
            options: { /* chart options */ }
        });
    }

    // ... other chart creation methods

    initChartControls() {
        // Chart controls implementation
    }

    animateStats() {
        // Animated stats implementation
    }

    showActionToast(action) {
        // Toast notification implementation
    }

    updateLiveStats() {
        // Live stats update implementation
    }

    updateLiveCharts() {
        // Live chart update implementation
    }
}

// Initialize if on dashboard page
if (document.querySelector('.dashboard-container')) {
    document.addEventListener('DOMContentLoaded', () => {
        new DashboardManager();
    });
}