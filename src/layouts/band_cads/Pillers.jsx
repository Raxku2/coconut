import { For } from "solid-js";
import { cards } from "../../store";
import { PillerCard } from "../../components";

function Pillers() {


    return (
        < div class="grid grid-cols-1 lg:grid-cols-12 gap-8" >

            <For each={cards}>{(card, index) => (
                <PillerCard {...card} />
            )}

            </For>
        </div >

    );
}
export default Pillers;