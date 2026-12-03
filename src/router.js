import { lazy } from "solid-js";
import { createRouter } from "@solidjs/router";

export const Router = createRouter({
    routes: [
        { path: "/", component: lazy(() => import("./pages/Home/Landng")) },
        { path: "/privacypol", component: lazy(() => import("./pages/essential/Privacy")) },
        { path: "/t&c", component: lazy(() => import("./pages/essential/Terms")) },
        { path: "/refundpol", component: lazy(() => import("./pages/essential/RefundPolicy")) },
        { path: "*404", component: lazy(() => import("./pages/default/Notfound")) },
    ],
});

export const { paths } = Router;