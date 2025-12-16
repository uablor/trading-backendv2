import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    children: [
      {
        path: "/",
        name: "homepage",
        component: () => import("../views/module/Homepage.vue"),
      },
      {
        path: "/chart_trading",
        name: "chart",
        component: () => import("../views/module/btc-trading/views/index.vue"),
     },
      {
        path: "/footer",
        name: "footer",
        component: () => import("../components/Footer/Footer.vue"),
      },
      {
        path: "/verify2fa",
        name: "verify2fa",
        component: () => import("../views/module/signin-signup/components/verify2FA.component.vue"),
  },
      {

        path: "/two",
        name: "two",
        component: () => import("../views/module/profile/components/two.vue"),

      },
      {
        path: "/profile",
        name: "profile",
        component: () => import("../views/module/profile/views/index.vue"),
   },
      {
        path: "/chart_buy_sell",
        name: "chart_buy_sell",

        component: () => import("../views/chart_buy_sell.vue"),
      },

      {
        path: "/login",
        name: "login",
        component: () => import("../views/module/signin-signup/components/login.component.vue"),
      },
      {
        path: "/register",
        name: "register",

        component: () => import("../views/module/signin-signup/components/register.component.vue"),

      },

      {
        path: "/sidebar",
        name: "sidebar",

        component: () => import("../components/Sidebar/Sidebar.vue"),
    },

      {
        path: "/navbar",
        name: "navbar",
        component: () => import("../components/Navbar/Navbar.vue"),

      },
      {
        path: "/wallet",
        name: "wallet",

        component: () => import("../views/module/wallet/views/index.vue"),
      },
      {
        path: "/send-email-reset-password",
        name: "send-email-reset-password",
        component: () => import("../views/module/signin-signup/components/emailResetpassword.component.vue"),
      },
      {
        path: "/reset-password",
        name: "reset-password",
        component: () => import("../views/module/signin-signup/components/resetPassword.component.vue"),
      },
      {
        path: "/resend-email-verify",
        name: "resend-email-verify",
        component: () => import("../views/module/signin-signup/components/resendEmailverify.component.vue"),
      },

      // {
      //   path: "/buy_Sell",
      //   name: "buy_Sell",
      //   component: Buy_Sell,
      // },
    ],
  },
];
const router = createRouter({
  history: createWebHistory(), //import.meta.env.BASE_URL
  routes,
});

// router.beforeEach(async (to) => {
//   // redirect to login page if not logged in and trying to access a restricted page
//   const publicPages = [
//     "/login",
//     "/register",
//     "/welcome",
//   ];
//   const authRequired = !publicPages.includes(to.path);
//   const store = useAuthStore();

//   const { isAuth } = store;

//   if (authRequired && !isAuth) {
//     // auth.returnUrl = to.fullPath;
//     return "/login";
//   } else if (isAuth && to.path === "/register") return "/register";
// });

export default router;
