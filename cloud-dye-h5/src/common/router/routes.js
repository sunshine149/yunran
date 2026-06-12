/**
 * 路由定义
 * 作者：夏冬琦 2021-08
 */


const routes = [

    //访问路由“/”,自动重定向到"/home"
    {
        path: '/',
        redirect: '/home'
    },   
    {
        path: '/home',
        name: 'Home',
        component: () => import('@/views/home.vue')       
    },
    {
        path: '/login',
        name: "Login",
        component: () => import('@/views/login.vue')
    },
    {
        path: '/security/password',
        name: "SecurityPassword",
        component: () => import('@/views/security/password/index.vue')
    },
    {
        path: '/process/pretreatment',
        name: "ProcessPretreament",
        component: () => import('@/views/process/pretreatment/index.vue')
    },
    {
        path: '/process/dye',
        name: "ProcessDye",
        component: () => import('@/views/process/dye/index.vue')
    },
    {
        path: '/process/print',
        name: "ProcessPrint",
        component: () => import('@/views/process/print/index.vue')
    },
    {
        path: '/process/arrange',
        name: "ProcessArrange",
        component: () => import('@/views/process/arrange/index.vue')
    },
    {
        path: '/process/store',
        name: "ProcessStore",
        component: () => import('@/views/process/store/index.vue')
    },
    {
        path: '/process/out',
        name: "ProcessOut",
        component: () => import('@/views/process/out/index.vue')
    },







    {
        path: '/404',
        name: "NotFound",
        component: () => import('@/views/404.vue')
    },
    {
        path:'/emp',
        name:'Emp',
        component:()=> import('@/views/emp.vue')
    },
    {
        path:'/emp-add',
        name:'EmpAdd',
        component:()=> import('@/views/emp-add.vue')
    },
    {
        path:'/emp-upd',
        name:'EmpUpd',
        component:()=> import('@/views/emp-upd.vue')
    }

];

// 判断路由是否存在
const existsRoute_inner = (path,theRoutes)=>{
    for (let i = 0; i < theRoutes.length; i++) {
        const r = theRoutes[i];
        if (r.path == path) {
            return true;
        }
        if (r.children && r.children.length) {
            const existsInChildren = existsRoute_inner(path,r.children);
            if(existsInChildren)return true;            
        }
    }
    return false;
};

export const existsRoute = (path) => {

    return existsRoute_inner(path,routes);

    // for (let i = 0; i < routes.length; i++) {
    //     const r = routes[i];
    //     if (r.path == path) {
    //         return true;
    //     }
    //     if (r.children && r.children.length) {
    //         for (let k = 0; k < r.children.length; k++) {
    //             const sr = r.children[k];
    //             if (sr.path == path) {
    //                 return true;
    //             }
    //         }
    //     }
    // }
    // return false;
};

export default routes;