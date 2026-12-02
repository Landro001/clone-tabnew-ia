import Link from "next/link";
import { getContent } from "../../lib/content";
import AdminForm from "./admin-form";

export const metadata = {
  title: "admin",
};

export default async function AdminPage() {
  const content = await getContent();

  return (
    <>
      <div className="skins-scene" aria-hidden="true" />
      <div className="admin-wrap">
        <header className="topbar">
          <div>
            <div className="mono-tag">freddie&apos;s shed • bristol • /admin</div>
            <h1 className="skins-logo" style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)" }}>
              editar nossa carta
            </h1>
          </div>
          <Link href="/" className="btn btn-ghost" style={{ textDecoration: "none" }}>
            ♥ ver carta (/)
          </Link>
        </header>

        <AdminForm initial={content} />
      </div>
    </>
  );
}
