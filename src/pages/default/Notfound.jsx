import { PageSEO } from "../../components/PageSEO";
import { SEO_PAGES } from "../../config/seo";

function Notfound() {

    return (
        <div>
            <PageSEO {...SEO_PAGES.notFound} />

            <h1>
                Notfound
            </h1>

        </div>
    );
}
export default Notfound;