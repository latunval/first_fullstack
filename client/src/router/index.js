import HomeView from "@/views/HomeView.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: HomeView,
    },
    {
      path: "/trainees",
      name: "TraineesList",
      component: () => import("../views/TraineesList.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/trainees/:id",
      name: "TraineeProfile",
      component: () => import("@/views/TraineeProfile.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/trainees/create",
      name: "CreateTrainee",
      component: () => import("../views/CreateTrainee.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/trainees/:id/edit",
      name: "EditTrainee",
      component: () => import("@/views/EditTrainee.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/SignUp",
      name: "sign-up",
      component: () => import("@/views/SignUp.vue"),
    },
    {
      path: "/LogIn",
      name: "LogIn",
      component: () => import("@/views/LogIn.vue"),
    },
  ],
});


router.beforeEach((to, from, next) => {
  const isAuthenticated = !!sessionStorage.getItem("auth_token");

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: "LogIn" });
  } else if ((to.name === "LogIn" || to.name === "sign-up") && isAuthenticated) {
    next({ name: "Home" }); // prevent going to login/signup when already logged in
  } else {
    next();
  }
});


export default router;
