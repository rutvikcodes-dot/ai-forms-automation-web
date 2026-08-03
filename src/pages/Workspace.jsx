import { GenerateChanges } from "../components/generation";
import { RepositoryIndex } from "../components/indexing";
import { Progress } from "../components/progress";
import { Requirements } from "../components/requirements";
import { Retrieval } from "../components/retrieval";
import { Upload } from "../components/upload";
import { MainLayout } from "../layouts/MainLayout";

export function Workspace() {
  return (
    <MainLayout>
      <div className="grid gap-8">
        <Upload />
        <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-8">
            <Retrieval />
            <Requirements />
          </div>
          <aside className="grid min-w-0 content-start gap-8 xl:sticky xl:top-8">
            <Progress />
            <RepositoryIndex />
          </aside>
        </div>
        <GenerateChanges />
      </div>
    </MainLayout>
  );
}
