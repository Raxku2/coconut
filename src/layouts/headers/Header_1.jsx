
function Header_1() {

    return (
        <>

            {/* Header */}
            <header class="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-2xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
                <div class="h-20 max-w-[1600px] mx-auto px-5 md:px-16 flex items-center justify-between gap-8">
                    <div class="flex items-center gap-3">
                        <img
                            alt="KANI Monogram Crest Logo"
                            class="h-8 w-auto object-contain"
                            src="https://lh3.googleusercontent.com/aida/ALJJyrB2gmTUbEQ1twLPmER36hLFHVfUzgNPGuaZLlM37FUzCkRzgnZR852oTjaU0gVOGlkQhwMJCXSq4f7bvcN6iSQ6CwEylfC1HBLnf8RzuFF_R_99_SulcFfPwH3q4a6R3IPnn0zNAzDotab5zS7BcpymHOJkepGdxCLVHzI_oirA5GzMwv4Vg99IjvZfvfjlg7cfCxEevvxT3WKbVxYw3murSyqOdlQxMWLlBOIMqZhMQg"
                        />
                        <div class="flex flex-col">
                            <span class="font-display text-2xl font-medium uppercase tracking-wider text-on-surface leading-none">
                                KANI
                            </span>
                            <span class="text-[11px] font-semibold tracking-[0.22em] text-on-surface-variant leading-tight">
                                MAISON • GROUPE
                            </span>
                        </div>
                    </div>

                    <nav class="hidden xl:flex items-center gap-10">
                        <a
                            aria-current="page"
                            class="uppercase py-1.5 text-primary text-base/6 font-medium tracking-[0.02em]"
                            href="#"
                        >
                            La Maison
                        </a>
                        <a
                            class="text-[11px]/4 font-semibold tracking-[0.22em] uppercase text-on-surface-variant hover:text-on-surface py-1.5"
                            href="#divisions"
                        >
                            Les Maisons
                        </a>
                        <a
                            class="text-[11px]/4 font-semibold tracking-[0.22em] uppercase text-on-surface-variant hover:text-on-surface py-1.5"
                            href="#"
                        >
                            Savoir-Faire
                        </a>
                        <a
                            class="text-[11px]/4 font-semibold tracking-[0.22em] uppercase text-on-surface-variant hover:text-on-surface py-1.5"
                            href="#"
                        >
                            L'Atelier
                        </a>
                        <a
                            class="text-[11px]/4 font-semibold tracking-[0.22em] uppercase text-on-surface-variant hover:text-on-surface py-1.5"
                            href="#petition"
                        >
                            Concierge
                        </a>
                    </nav>

                    <div class="flex items-center gap-6">
                        <a
                            class="relative inline-flex items-center justify-center px-6 py-1.5 rounded-xl bg-surface-container-low text-on-surface text-[11px]/4 font-semibold tracking-[0.22em] uppercase hover:bg-secondary-container hover:text-on-surface shadow-[0_0_24px_rgba(124,102,220,0.22)] hover:shadow-[0_0_36px_rgba(124,102,220,0.45)]"
                            href="#petition"
                        >
                            <span class="relative z-10">Accès Privé</span>
                        </a>
                        <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-on-primary text-[18px]">
                                person
                            </span>
                        </div>
                    </div>
                </div>
            </header>


        </>
    );
}
export default Header_1;