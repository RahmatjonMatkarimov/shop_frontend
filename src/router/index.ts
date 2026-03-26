import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
    {
        path: '/login',
        name: 'Login',
        component: () => import('../views/LoginView.vue'),
        meta: { layout: 'auth', requiredAuth: false },
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('../views/RegisterView.vue'),
        meta: { layout: 'auth', requiredAuth: false },
    },
    {
        path: '/',
        name: 'Landing',
        component: () => import('../views/LandingView.vue'),
        meta: { layout: 'auth', requiredAuth: false },
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/products',
        name: 'Products',
        component: () => import('../views/ProductsView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/categories',
        name: 'Categories',
        component: () => import('../views/CategoriesView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/sales',
        name: 'Sales',
        component: () => import('../views/SalesView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/debts',
        name: 'Debts',
        component: () => import('../views/DebtsView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/low-stock',
        name: 'LowStock',
        component: () => import('../views/LowStockView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/top-selling',
        name: 'TopSelling',
        component: () => import('../views/TopSellingView.vue'),
        meta: { layout: 'main', requiredAuth: true },
    },
    {
        path: '/admin/shops',
        name: 'AdminShops',
        component: () => import('../views/AdminShopsView.vue'),
        meta: { layout: 'admin', requiredAuth: true, isAdmin: true },
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, _from) => {
    const authStore = useAuthStore();

    // Auth check
    if (to.meta.requiredAuth && !authStore.isAuthenticated) {
        return '/login';
    }

    // Prevent logged in users from visiting login/register
    if ((to.path === '/login' || to.path === '/register') && authStore.isAuthenticated) {
        return authStore.isAdmin ? '/admin/shops' : '/';
    }

    // Role check for admin pages
    if (to.meta.isAdmin && !authStore.isAdmin) {
        return '/'; // Redirect regular users to dashboard
    }

    // Redirect authenticated users from landing to dashboard
    if (to.path === '/' && authStore.isAuthenticated) {
        return authStore.isAdmin ? '/admin/shops' : '/dashboard';
    }

    // Redirect admins from regular dashboard to admin area
    if (to.path === '/dashboard' && authStore.isAdmin) {
        return '/admin/shops';
    }

    return true;
});

// Dynamic title management
const baseTitle = 'SavdoPro';
const titles: Record<string, string> = {
    Landing: 'Eng Mukammal Savdo va Sklad Tizimi',
    Login: 'Tizimga Kirish',
    Register: 'Ro\'yxatdan O\'tish',
    Dashboard: 'Asosiy Panel',
    Products: 'Mahsulotlar Boshqaruvi',
    Categories: 'Kategoriyalar',
    Sales: 'Savdo Tarixi',
    Debts: 'Qarzlar Nazorati',
    LowStock: 'Kam Qolgan Mahsulotlar',
    TopSelling: 'Ko\'p Sotilgan Mahsulotlar',
    AdminShops: 'Do\'konlar Nazorati (Admin)'
};

router.afterEach((to) => {
    const pageTitle = titles[to.name as string] || (to.name as string);
    document.title = `${baseTitle} - ${pageTitle}`;
});

export default router;
