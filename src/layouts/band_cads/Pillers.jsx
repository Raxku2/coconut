import { For } from "solid-js";

import { PillerCard } from "../../components";
import { divisionCards } from "../../store";

function Pillers() {


    return (
        < div class="grid grid-cols-1 lg:grid-cols-12 gap-8" >

            <For each={divisionCards}>{(card, index) => (
                <PillerCard {...card} index={index() + 1} total={divisionCards.length} />
            )}

            </For>
        </div >

    );
}
export default Pillers;