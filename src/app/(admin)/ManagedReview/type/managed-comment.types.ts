import type { CommentType } from "@/features/rooms/types/comment.types";

export type ManagedComment = CommentType & {
  roomName: string;
  roomImage: string | null;
  reviewerName: string;
  reviewerEmail: string | null;
  reviewerAvatar: string | null;
};

export type ManagedCommentRoomOption = {
  value: number;
  label: string;
};

export type ManagedCommentsPage = {
  items: ManagedComment[];
  total: number;
  page: number;
  pageSize: number;
  roomOptions: ManagedCommentRoomOption[];
};