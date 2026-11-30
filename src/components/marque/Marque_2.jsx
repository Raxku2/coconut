import { animate } from "animejs";
import { For, onSettled } from "solid-js";

function Marque_2(props) {
    let MarqueeRef;
    let animaton;

    onSettled(() => {
        if (!MarqueeRef) return;
        animaton = animate(MarqueeRef, {
            x: ["0%", "-50%"], loop: true, duration: 80000, ease: 'linear'
        })

        return () => controls.cancel();
    });

    const renderGroup = (hidden = false) => (
        <div
            aria-hidden={hidden || undefined}
            class="flex shrink-0 items-center gap-10 pr-10 font-display text-xs/4 font-medium uppercase text-on-surface-variant tracking-[3px]"
        >
            <For each={["KANI GROUP", "MAISON DE DISTINCTION", "VANGUARDIA & SAVOIR-FAIRE", "EST. MMXXIV", "ART • CODE • COUTURE • LOGISTIQUE"]}>
                {(titles, index) => (
                    <>
                        <span>{titles}</span>
                        <span class="text-primary text-[10px]">◆</span>
                    </>
                )}
            </For>
        </div>
    );

    return (
        <div class="fixed top-0 left-0 w-full z-40 bg-surface-container-lowest/90 backdrop-blur-xl overflow-hidden py-2 select-none">
            <div
                ref={MarqueeRef}
                class="flex w-max whitespace-nowrap items-center will-change-transform"
            >
                {renderGroup(false)}
                {renderGroup(true)}
                {renderGroup(true)}
                {renderGroup(true)}
                {renderGroup(true)}
                {renderGroup(true)}
            </div>
        </div>
    );
}

export default Marque_2;