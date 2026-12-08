import { notFound } from "next/navigation";

import RoomDetailContent from "./RoomDetailContent";

type RoomDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RoomDetailPage({ params }: RoomDetailPageProps) {
  const { id } = await params;

  const match = /^(?:[a-z0-9]+(?:-[a-z0-9]+)*-)?([1-9]\d*)$/.exec(id);
  const roomId = match ? Number(match[1]) : NaN;

  if (!Number.isSafeInteger(roomId)) {
    notFound();
  }

  return <RoomDetailContent roomId={roomId} />;
}
