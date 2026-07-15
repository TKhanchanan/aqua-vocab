import { notFound } from "next/navigation";
import { GameBoard } from "@/features/games/GameBoard";
import { games } from "@/lib/data/content";
export default async function GamePage({ params }: { params: Promise<{ gameId: string }> }) { const { gameId } = await params; const game = games.find(([id]) => id === gameId); if (!game) notFound(); return <GameBoard title={game[1]} />; }
