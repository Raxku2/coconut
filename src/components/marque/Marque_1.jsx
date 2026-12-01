import { onSettled } from "solid-js";
import { animate } from "animejs";

const MarqueeGroup = (props) => (
    <div
        ref={props.ref}
        aria-hidden={props.hidden ? "true" : undefined}
        class="flex shrink-0 items-center gap-16 pr-16 font-display text-2xl/8 md:text-[32px]/10 font-medium uppercase text-on-surface-variant/80 tracking-[0.2em]"
    >
        <span>MACHA HAUTE APPAREL & MERCH</span>
        <span class="text-primary text-xs">◆</span>
        <span class="font-light italic text-on-surface">
            KANI PARCEL LOGISTIQUE PRIVÉE
        </span>
        <span class="text-primary text-xs">◆</span>
        <span>KANI CODE STUDIO IT & MENTORAT</span>
        <span class="text-primary text-xs">◆</span>
        <span class="font-light italic text-on-surface">
            KANI TECH BESPOKE IOT & ELECTRONICS
        </span>
        <span class="text-primary text-xs">◆</span>
        <span>KANI ART STUDIO ART & DÉCOR</span>
        <span class="text-primary text-xs">◆</span>
    </div>
);

function Marque_1() {
    let sectionRef;
    let trackRef;
    let firstGroupRef;
    onSettled(() => {
        const SPEED = 190; // pixels per second
        const motion = { speed: SPEED }; // positive = move right, negative = move left

        let position = 0;
        let groupWidth = firstGroupRef.offsetWidth || 1;
        let lastScrollY = window.scrollY;
        let lastFrameTime = 0;
        let frameId = null;
        let isRunning = false;
        let direction = 1; // 1 = left-to-right, -1 = right-to-left
        let turnAnimation = null;

        console.log(lastScrollY);
        

        
        function changeDirection(newDirection) {
            if (newDirection === direction) {
                return;
            }
            direction = newDirection;

            if (turnAnimation) {
                turnAnimation.pause();
            }

            turnAnimation = animate(motion, {
                speed: direction * SPEED,
                duration: 450,
                ease: "outCubic",
            });
        }

        
        function handleScroll() {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 0) {
                return;
            }

            const scrollChange = currentScrollY - lastScrollY;

            
            if (Math.abs(scrollChange) < 2) {
                return;
            }

            if (scrollChange > 0) {
                changeDirection(1); // Scrolling down -> left to right
            } else {
                changeDirection(-1); // Scrolling up -> right to left
            }

            lastScrollY = currentScrollY;
        }

        // Move the marquee a small step on every screen frame
        function animateFrame(currentTime) {
            if (!isRunning) {
                return;
            }

            // Measure how many seconds passed since the previous frame
            let secondsPassed = 0;
            if (lastFrameTime !== 0) {
                secondsPassed = (currentTime - lastFrameTime) / 1000;
            }

            // Cap the gap so switching browser tabs doesn't cause a jump
            if (secondsPassed > 0.05) {
                secondsPassed = 0.05;
            }
            lastFrameTime = currentTime;

            // Update horizontal position
            position = position + motion.speed * secondsPassed;

            // Loop seamlessly once one full copy has scrolled past
            while (position <= -groupWidth) {
                position = position + groupWidth;
            }
            while (position >= 0) {
                position = position - groupWidth;
            }

            trackRef.style.transform = `translate3d(${position}px, 0, 0)`;
            frameId = requestAnimationFrame(animateFrame);
        }

        function startMarquee() {
            if (isRunning) {
                return;
            }
            isRunning = true;
            lastScrollY = window.scrollY;
            lastFrameTime = 0;

            window.addEventListener("scroll", handleScroll, { passive: true });
            frameId = requestAnimationFrame(animateFrame);
        }

        function stopMarquee() {
            if (!isRunning) {
                return;
            }
            isRunning = false;

            window.removeEventListener("scroll", handleScroll);

            if (frameId !== null) {
                cancelAnimationFrame(frameId);
                frameId = null;
            }

            if (turnAnimation) {
                turnAnimation.pause();
            }
            motion.speed = direction * SPEED;
        }

        // Keep the loop width accurate when the window resizes or fonts load
        const resizeWatcher = new ResizeObserver(function () {
            if (firstGroupRef && firstGroupRef.offsetWidth > 0) {
                groupWidth = firstGroupRef.offsetWidth;
            }
        });
        resizeWatcher.observe(firstGroupRef);

        // Start 100px before entering the screen, pause when off-screen
        const screenWatcher = new IntersectionObserver(
            function (entries) {
                const section = entries[0];
                if (section.isIntersecting) {
                    startMarquee();
                } else {
                    stopMarquee();
                }
            },
            { rootMargin: "100px 0px" }
        );
        screenWatcher.observe(sectionRef);

        // Clean up listeners and observers when the component unmounts
        return function () {
            stopMarquee();
            resizeWatcher.disconnect();
            screenWatcher.disconnect();
        };
    });

    return (
        <section
            ref={sectionRef}
            class="w-full bg-surface-container-low overflow-hidden py-5 shadow-inner"
        >
            <div
                ref={trackRef}
                class="flex w-max whitespace-nowrap items-center will-change-transform"
            >
                <MarqueeGroup ref={firstGroupRef} />
                <MarqueeGroup hidden />
                <MarqueeGroup hidden />
                <MarqueeGroup hidden />
            </div>
        </section>
    );
}

export default Marque_1;