import { PageSEO } from "../../components/PageSEO";
import { SEO_PAGES } from "../../config/seo";

function AboutKani() {

    return (
        <div
            class="pt-20"
        >
            <PageSEO {...SEO_PAGES.about} />

            AboutKani

            <h1>ok</h1>
        </div>
    );
}
export default AboutKani;