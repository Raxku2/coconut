import { For, Show, omit } from "solid-js";

const fieldClasses =
    "w-full px-6 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-[15px]/6 placeholder:text-on-surface-variant/40 focus:outline-none focus:bg-surface-container transition-all";

export function FormField(props) {
    const fieldProps = omit(
        props,
        "label",
        "colClass",
        "options",
        "value",
        "onValueChange",
    );

    return (
        <div class={`${props.colClass ?? "md:col-span-4"} flex flex-col gap-1.5`}>
            <label class="text-[11px]/4 font-semibold uppercase text-on-surface-variant tracking-wider">
                {props.label}
            </label>

            <Show
                when={props.options}
                fallback={
                    <input
                        class={fieldClasses}
                        value={props.value}
                        onInput={(e) => props.onValueChange?.(e.currentTarget.value)}
                        {...fieldProps}
                    />
                }
            >
                <select
                    class={fieldClasses}
                    value={props.value}
                    onChange={(e) => props.onValueChange?.(e.currentTarget.value)}
                    {...fieldProps}
                >
                    <For each={props.options}>
                        {(option) => (
                            <option
                                class="bg-surface-container"
                                value={option.value}
                                selected={option.value === props.value}
                            >
                                {option.label}
                            </option>
                        )}
                    </For>
                </select>
            </Show>
        </div>
    );
}