import { z } from "zod";

function positiveRoomInteger(label: string) {
  const message = `${label} phải là số nguyên từ 1 trở lên.`;

  return z.number().int(message).min(1, message);
}

export const roomWriteSchema = z.object({
  tenPhong: z.string().trim().min(1, "Vui lòng nhập tên phòng."),
  maViTri: z.number().int().positive("Vui lòng chọn vị trí."),
  giaTien: positiveRoomInteger("Giá mỗi đêm"),
  khach: positiveRoomInteger("Số khách"),
  phongNgu: positiveRoomInteger("Phòng ngủ"),
  giuong: positiveRoomInteger("Giường"),
  phongTam: positiveRoomInteger("Phòng tắm"),
  moTa: z.string().trim(),
  hinhAnh: z.string().trim(),
  mayGiat: z.boolean(),
  banLa: z.boolean(),
  tivi: z.boolean(),
  dieuHoa: z.boolean(),
  wifi: z.boolean(),
  bep: z.boolean(),
  doXe: z.boolean(),
  hoBoi: z.boolean(),
  banUi: z.boolean(),
});