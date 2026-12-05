import { Show } from "solid-js";
import { ikOptimize } from "../../config/seo";

const COL_SPAN_CLASSES = {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3",
    4: "lg:col-span-4",
    5: "lg:col-span-5",
    6: "lg:col-span-6",
    7: "lg:col-span-7",
    8: "lg:col-span-8",
    9: "lg:col-span-9",
    10: "lg:col-span-10",
    11: "lg:col-span-11",
    12: "lg:col-span-12",
};

function PillerCard(props) {
    return (
        <article class={`${COL_SPAN_CLASSES[props.card_size] ?? "lg:col-span-12"} group rounded-lg overflow-hidden bg-surface-container-low flex flex-col justify-between hover:bg-surface-container shadow-xl`}>
            <div class="p-10 flex flex-col gap-3 z-10 relative">
                <div class="flex items-center justify-between">
                    <span
                        class="px-3 py-1 rounded-xl bg-surface-container-highest text-primary text-[11px]/4 font-semibold uppercase tracking-widest"
                        style={{ "background-color": props.tag_color || undefined }}
                    >
                        {props.tag_primary}
                    </span>
                    <span class="text-[11px]/4 font-semibold text-on-surface-variant tracking-widest">
                        MAISON {String(props.index ?? 1).padStart(2, "0")} / {String(props.total ?? 5).padStart(2, "0")}
                    </span>
                </div>
                <h3 class="font-display text-[32px]/10 font-medium tracking-[-0.01em] uppercase text-on-surface group-hover:text-primary">
                    {props.title}
                </h3>
                <p class="text-base/6 tracking-[0.02em] text-on-surface font-light">
                    {props.desc_primary}
                </p>
                <p class="text-[15px]/6 tracking-[0.01em] text-on-surface-variant max-w-xl">
                    {props.desc_secondary}
                </p>
            </div>

            <div class="relative h-72 md:h-96 w-full overflow-hidden mt-3">
                <Show when={props.thumbnal}>
                    <img
                        alt={props.alt || `${props.title} — ${props.desc_primary}`}
                        title={props.title}
                        class="w-full h-full object-cover"
                        src={ikOptimize(props.thumbnal, "w-1200,f-auto,q-85")}
                        loading={props.index <= 2 ? "eager" : "lazy"}
                        decoding="async"
                    />
                </Show>
                <div class="absolute inset-0 bg-linear-to-t from-surface-container-low via-transparent to-transparent" />
            </div>

            <div class="p-10 pt-1.5 flex items-center justify-between z-10">
                <Show when={props.comment}>
                    <div class="flex items-center gap-1.5 text-[11px]/4 font-semibold tracking-[0.22em] text-on-surface-variant">
                        <span>{props.comment}</span>
                    </div>
                </Show>
                <Show when={props.btn_text && props.btn_url}>
                    <a
                        class="inline-flex items-center gap-2 text-on-surface hover:text-primary text-[11px]/4 font-semibold uppercase tracking-widest"
                        href={props.btn_url}
                        target="_blank"
                        rel="noopener"
                        aria-label={`${props.btn_text} — Visit ${props.title}`}
                    >
                        <span>{props.btn_text}</span>
                        <span class="material-symbols-outlined text-[16px]">
                            arrow_forward
                        </span>
                    </a>
                </Show>
            </div>
        </article>
    );
}

export default PillerCard;