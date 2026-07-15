import { notFound } from "next/navigation";
import { ProgressDetails, type ProgressGroup } from "@/features/shared/ProgressDetails";

const groups = new Set<ProgressGroup>(["practiced", "mastered", "saved"]);
export default async function ProgressDetailsPage({ params }: { params: Promise<{ group: string }> }) { const { group } = await params; if (!groups.has(group as ProgressGroup)) notFound(); return <ProgressDetails group={group as ProgressGroup} />; }
