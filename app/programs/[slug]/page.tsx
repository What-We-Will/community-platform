import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProgramPageView } from "@/components/programs/program-page";
import { createClient } from "@/lib/supabase/server";
import { corePrograms } from "@/lib/programs";
import { getProgramPage, programPages, programPath } from "@/lib/program-pages";
import { canonicalPath } from "@/lib/seo";

export function generateStaticParams() {
  return programPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getProgramPage(slug);
  const program = corePrograms.find((item) => item.id === page?.coreProgramId);
  if (!page || !program) return {};

  return {
    title: page.title,
    description: program.summary,
    alternates: canonicalPath(programPath(page)),
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getProgramPage(slug);
  if (!page) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <ProgramPageView user={user} page={page} />;
}
