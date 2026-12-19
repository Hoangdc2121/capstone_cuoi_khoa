import { Empty } from "antd";
import { AppNavigationLink as Link } from "@/components/common/AppNavigation";

import AppImagePlaceholder from "@/components/common/AppImagePlaceholder";
import type { BookingType } from "@/features/booking/types/booking.types";
import getRoomHref from "@/features/rooms/utils/getRoomHref";

import TripCard from "../../../trips/components/results/TripCard";
import { formatTripDate } from "../../../trips/utils/formatTripDate";
import ProfileBookingRow from "./ProfileBookingRow";
import loadProfileBookings, {
  type ProfileBookingsVariant,
} from "./loadProfileBookings";

type ProfileBookingsProps = {
  bookings: readonly BookingType[];
  variant?: ProfileBookingsVariant;
};

export default async function ProfileBookings({
  bookings,
  variant = "grid",
}: ProfileBookingsProps) {
  const { sortedBookings, roomsById, locationsById } =
    await loadProfileBookings(bookings, variant);

  return (
    <section aria-labelledby="profile-bookings-title">
      <h2
        id="profile-bookings-title"
        className="m-0! font-heading text-xl! font-semibold! sm:text-2xl!"
      >
        Phòng đã đặt
      </h2>

      {sortedBookings.length === 0 ? (
        <div className="mt-4">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span className="text-sm text-muted-foreground">
                Bạn chưa có phòng nào được đặt.
              </span>
            }
            styles={{ image: { height: 32 } }}
            className="m-0! py-4"
          />

          <Link
            href="/explore"
            className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent-foreground! no-underline! hover:underline!"
          >
            Khám phá chỗ ở
          </Link>
        </div>
      ) : variant === "overview" ? (
        <ul className="m-0 mt-4 list-none divide-y divide-border p-0">
          {sortedBookings.map((booking) => {
            const room = roomsById.get(booking.maPhong);
            const roomName =
              room?.tenPhong?.trim() || `Phòng #${booking.maPhong}`;
            const image = room?.hinhAnh?.trim();
            const location = room ? locationsById.get(room.maViTri) : undefined;

            const locationLabel = [
              location?.tenViTri?.trim(),
              location?.tinhThanh?.trim(),
            ]
              .filter(Boolean)
              .join(", ");

            const roomDetails = room
              ? [
                  `${room.khach} khách tối đa`,
                  `${room.phongNgu} phòng ngủ`,
                  `${room.giuong} giường`,
                  `${room.phongTam} phòng tắm`,
                ].join(" · ")
              : "";

            const amenities = room
              ? [
                  room.wifi && "Wi-Fi",
                  room.mayGiat && "Máy giặt",
                  room.tivi && "Tivi",
                  room.doXe && "Đỗ xe",
                  room.hoBoi && "Hồ bơi",
                ]
                  .filter(Boolean)
                  .join(" · ")
              : "";

            return (
              <ProfileBookingRow key={booking.id}>
                <Link
                  href={getRoomHref(booking.maPhong, room?.tenPhong)}
                  className="group grid min-w-0 gap-3 rounded-2xl p-2 text-foreground! no-underline! transition-[background-color,box-shadow] duration-200 hover:bg-card hover:shadow-lg focus-visible:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center sm:gap-4 sm:p-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-5"
                >
                  <div className="aspect-video w-full overflow-hidden rounded-xl bg-muted">
                    {image ? (
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]"
                      />
                    ) : (
                      <AppImagePlaceholder />
                    )}
                  </div>

                  <div className="min-w-0">
                    {locationLabel && (
                      <p className="m-0! text-xs! leading-5! text-muted-foreground!">
                        {locationLabel}
                      </p>
                    )}

                    <h3 className="m-0! line-clamp-2 font-heading text-base! font-semibold! leading-snug! group-hover:text-accent-foreground! sm:text-lg!">
                      {roomName}
                    </h3>

                    <dl className="m-0 mt-3 grid grid-cols-2 gap-2 rounded-lg bg-muted px-2.5 py-2 sm:gap-3 sm:px-3">
                      <div className="min-w-0">
                        <dt className="text-xs text-muted-foreground">
                          Nhận phòng
                        </dt>
                        <dd className="m-0 mt-1 text-sm leading-snug font-semibold text-foreground xl:text-base">
                          {formatTripDate(booking.ngayDen)}
                        </dd>
                      </div>

                      <div className="min-w-0">
                        <dt className="text-xs text-muted-foreground">
                          Trả phòng
                        </dt>
                        <dd className="m-0 mt-1 text-sm leading-snug font-semibold text-foreground xl:text-base">
                          {formatTripDate(booking.ngayDi)}
                        </dd>
                      </div>
                    </dl>

                    <p className="mb-0! mt-2! text-xs! leading-5! text-muted-foreground!">
                      <span className="font-semibold text-foreground">
                        Đơn #{booking.id}
                      </span>
                      {" · "}
                      {booking.soLuongKhach} khách đã đặt
                    </p>

                    {(roomDetails || amenities) && (
                      <div className="mt-1.5 text-muted-foreground">
                        {roomDetails && (
                          <p className="m-0! text-xs! leading-5!">
                            {roomDetails}
                          </p>
                        )}

                        {amenities && (
                          <p className="m-0! line-clamp-1 text-xs! leading-5! sm:line-clamp-2">
                            {amenities}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              </ProfileBookingRow>
            );
          })}
        </ul>
      ) : (
        <ul className="m-0 mt-4 grid list-none gap-x-6 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {sortedBookings.map((booking) => {
            const room = roomsById.get(booking.maPhong);

            return <TripCard key={booking.id} booking={booking} room={room} />;
          })}
        </ul>
      )}
    </section>
  );
}
