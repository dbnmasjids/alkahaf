import { BACKDROP_IMAGE } from "@/data/assets";

/** Fixed cave photo behind the page; place inside a `relative isolate` root. */
const PageBackdrop = ({ tinted = false }: { tinted?: boolean }) => (
  <>
    <div
      className="fixed inset-0 -z-10 bg-cover bg-center"
      style={{ backgroundImage: `url('${BACKDROP_IMAGE}')` }}
      aria-hidden="true"
    />
    {tinted && <div className="fixed inset-0 -z-10 bg-[hsl(214_50%_10%/0.6)]" aria-hidden="true" />}
  </>
);

export default PageBackdrop;
