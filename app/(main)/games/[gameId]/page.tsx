import { randomInt } from "node:crypto";
import { notFound } from "next/navigation";
import { GameBoard } from "@/features/games/GameBoard";
import { games } from "@/lib/data/content";
import { getVocabularyIndex } from "@/lib/data/server";
import { shuffle } from "@/lib/services/text";

export default async function GamePage({ params }: { params: Promise<{ gameId: string }> }) {
  const { gameId } = await params;
  const game = games.find(([id]) => id === gameId);
  if (!game) notFound();
  const vocabulary = shuffle(await getVocabularyIndex(), randomInt(0x1_0000_0000)).slice(0, 200);
  return <GameBoard title={game[1]} vocabulary={vocabulary} />;
}
