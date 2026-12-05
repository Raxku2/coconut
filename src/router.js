import { lazy } from "solid-js";
import { createRouter } from "@solidjs/router";
import { InfoLayout } from "./layouts/ndex";

export const Router = createRouter({
    routes: [
        { path: "/", component: lazy(() => import("./pages/Home/Landng")) },
        {
            component: InfoLayout,
            children: [

                { path: "/about", component: lazy(() => import("./pages/essential/AboutKani")) },
                { path: "/privacypol", component: lazy(() => import("./pages/essential/Privacy")) },
                { path: "/t&c", component: lazy(() => import("./pages/essential/Terms")) },
                { path: "/refundpol", component: lazy(() => import("./pages/essential/RefundPolicy")) },
            ]
        },
        { path: "*404", component: lazy(() => import("./pages/default/Notfound")) },
    ],
});

export const { paths } = Router;