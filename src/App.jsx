import { Loading } from "solid-js";
import { Router } from "./router";
import { KaniLogoLoader } from "./components";

export default function App() {
  return (
    <Router>
      {(props) => (


        <div class="bg-surface font-sans text-[15px]/6 tracking-[0.01em] text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container min-h-screen relative overflow-x-hidden select-none">
          {/* Ambient Radial Canvas Glow */}
          {/* <div class="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(75,55,157,0.18),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(148,127,246,0.08),transparent_40%)] z-0" /> */}



          <Loading fallback={
            <div class={"w-dvw h-dvh flex justify-center items-center "}>


              <KaniLogoLoader />
            </div>

          }>
            {props.children}
          </Loading>

        </div>
      )}
    </Router>
  );
}