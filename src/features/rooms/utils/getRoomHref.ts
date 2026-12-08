export default function getRoomHref(roomId: number, roomName = "") {
  const slug = roomName
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug ? `/rooms/${slug}-${roomId}` : `/rooms/${roomId}`;
}