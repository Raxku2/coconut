import { lazy } from "solid-js";
import { createRouter } from "@solidjs/router";

export const Router = createRouter({
    routes: [
        { path: "/", component: lazy(() => import("./pages/Home/Landng")) },
        { path: "*404", component: lazy(() => import("./pages/default/Notfound")) },
    ],
});

export const { paths } = Router;