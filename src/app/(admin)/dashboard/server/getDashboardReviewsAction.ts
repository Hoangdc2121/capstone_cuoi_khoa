"use server";

import { getDeferredDashboardReviews } from "./getDashboardReviews";

export default async function getDashboardReviewsAction() {
  return getDeferredDashboardReviews();
}