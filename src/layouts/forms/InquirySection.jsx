import { createSignal, createStore, For, onCleanup, Show, snapshot } from "solid-js";
import { FormField } from "../../components/fields/FormField";
import KaniLogoLoader from "../../components/loading/KaniLogoLoader";
import { inquirySubmitHandller } from "../../features/ndex";

const DIVISION_OPTIONS = [
    { value: "parcel", label: "KANI Parcel (Transit & Logistics)" },
    { value: "macha", label: "MACHA (Haute Couture Atelier)" },
    { value: "code", label: "KANI Code Studio (Software & AI)" },
    { value: "tech", label: "KANI Tech (Hardware & IoT)" },
    { value: "art", label: "KANI Art Studio (Fine Art Curation)" },
    { value: "general", label: "General Executive Inquiry" },
];

const TRUST_BADGES = [
    { icon: "lock", label: "CONFIDENTIAL COMMUNICATIONS" },
    { icon: "corporate_fare", label: "DEDICATED EXECUTIVE RESPONSE" },
    { icon: "public", label: "GLOBAL CLIENT DESKS" },
];

const INITIAL_FORM = {
    name: "",
    email: "",
    division: "parcel",
    inquiry: "",
};

export function InquirySection(props) {
    // "idle" | "loading" | "success"
    const [status, setStatus] = createSignal("idle");
    const [form, setForm] = createStore({ ...INITIAL_FORM });

    let resetTimer;
    onCleanup(() => clearTimeout(resetTimer));

    const resetForm = () => {
        setForm((d) => {
            Object.assign(d, INITIAL_FORM);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status() !== "idle") return;

        const payload = snapshot(form);
        setStatus("loading");

        try {
            // Replace with your actual API call
            // console.log("Inquiry payload:", payload);
            // await new Promise((resolve) => setTimeout(resolve, 1500));
            await inquirySubmitHandller(payload);

            resetForm();
            setStatus("success");

            // Return to the form after showing the success message
            resetTimer = setTimeout(() => {
                setStatus("idle");
            }, 30000);
        } catch (err) {
            console.error("Inquiry submission failed:", err);
            setStatus("idle");
        }
    };

    return (
        <section class="w-full bg-surface py-16 relative" id="inquiry" ref={props.ref}>
            <div class="max-w-300 mx-auto px-5 md:px-16">
                <div class="p-10 md:p-16 rounded-xl bg-surface-container-low shadow-2xl relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-96 h-96 bg-primary-container/15 rounded-full blur-3xl pointer-events-none" />

                    {/* Full-size Loading Overlay (mounts/unmounts automatically) */}
                    <Show when={status() === "loading"}>
                        <div class="absolute inset-0 z-20 flex items-center justify-center bg-surface-container-low/95 backdrop-blur-sm">
                            <KaniLogoLoader windStrength={2} windDuration={1} />
                        </div>
                    </Show>

                    {/* Full-size Success Overlay (mounts/unmounts automatically) */}
                    <Show when={status() === "success"}>
                        <div class="absolute inset-0 z-20 flex items-center justify-center bg-surface-container-low/95 backdrop-blur-sm p-6">
                            <div class="p-6 rounded-lg bg-surface-container-lowest flex items-center gap-3 max-w-md shadow-lg">
                                <span class="material-symbols-outlined text-primary text-[24px]">
                                    check_circle
                                </span>
                                <div class="flex flex-col">
                                    <span class="text-[11px]/4 font-semibold text-primary tracking-widest uppercase">
                                        INQUIRY RECEIVED
                                    </span>
                                    <span class="text-[13px]/5 tracking-[0.02em] text-on-surface-variant">
                                        A representative from the relevant division will reach out
                                        within one business day.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Show>

                    <div class="relative z-10 flex flex-col gap-10">
                        {/* Header */}
                        <div class="flex flex-col gap-1.5">
                            <div class="flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-primary" />
                                <span class="text-[11px]/4 font-semibold uppercase tracking-[0.24em] text-primary">
                                    DIRECT INQUIRY &amp; ENGAGEMENT
                                </span>
                            </div>
                            <h2 class="font-display text-[32px]/10 md:text-5xl/14 font-semibold uppercase text-on-surface tracking-tight">
                                Connect With KANI Group.
                            </h2>
                            <p class="text-lg/7 text-on-surface-variant max-w-2xl">
                                To initiate a partnership, commission bespoke work, or request
                                enterprise services, submit an inquiry to our executive office.
                            </p>
                        </div>

                        {/* Form */}
                        <form
                            class="grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
                            onSubmit={handleSubmit}
                        >
                            <FormField
                                colClass="md:col-span-4"
                                label="Name / Organization"
                                placeholder="e.g. Elena Rostova / Sterling Capital"
                                required
                                type="text"
                                value={form.name}
                                onValueChange={(val) => setForm((d) => { d.name = val; })}
                            />

                            <FormField
                                colClass="md:col-span-4"
                                label="Corporate Email"
                                placeholder="director@organization.com"
                                required
                                type="email"
                                value={form.email}
                                onValueChange={(val) => setForm((d) => { d.email = val; })}
                            />

                            <FormField
                                colClass="md:col-span-4"
                                label="Division of Interest"
                                options={DIVISION_OPTIONS}
                                value={form.division}
                                onValueChange={(val) => setForm((d) => { d.division = val; })}
                            />

                            <FormField
                                colClass="md:col-span-9"
                                label="Inquiry Details"
                                placeholder="Briefly outline your requirements or engagement scope..."
                                required
                                type="text"
                                value={form.inquiry}
                                onValueChange={(val) => setForm((d) => { d.inquiry = val; })}
                            />

                            <div class="md:col-span-3 flex">
                                <button
                                    class="w-full py-3.5 px-6 rounded-lg bg-primary text-on-primary text-[11px]/4 font-semibold uppercase tracking-widest hover:bg-primary-container transition-all shadow-[0_0_24px_rgba(124,102,220,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                                    disabled={status() !== "idle"}
                                    type="submit"
                                >
                                    <span>Submit Inquiry</span>
                                    <span class="material-symbols-outlined text-[16px]">send</span>
                                </button>
                            </div>
                        </form>

                        {/* Trust Badges Strip */}
                        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 text-[11px]/4 font-semibold text-on-surface-variant/70 tracking-widest">
                            <For each={TRUST_BADGES}>
                                {(badge) => (
                                    <div class="flex items-center gap-2">
                                        <span class="material-symbols-outlined text-[16px] text-primary">
                                            {badge.icon}
                                        </span>
                                        <span>{badge.label}</span>
                                    </div>
                                )}
                            </For>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}