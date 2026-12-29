"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { TripPlanView } from "@/components/trip-plan-view";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { fetchPublicTripPlan } from "@/lib/api";
import type { TripPlan } from "@/lib/types";

export default function SharedPlanPage() {
  const { copy, tx, locale } = useLocale();
  const params = useParams<{ token: string }>();
  const token = params.token;
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetchPublicTripPlan(token)
      .then(setPlan)
      .catch(() => setError(true));
  }, [token]);

  if (error) return <ErrorBlock onRetry={() => window.location.reload()} />;
  if (!plan) return <LoadingBlock />;

  return (
    <>
      <PageHero
        title={tx(copy.sharePlanTitle)}
        support={tx(plan.summary)}
        image="/images/ha-long.jpg"
        imageAlt={localeAlt(locale, "Ha Long Bay", "ဟာလောင်းပင်လယ်ကွေ့", "Vịnh Hạ Long")}
        compact
      />
      <PageContainer as="section" pull>
        <div className="max-w-3xl">
          <div className="av-marketing-surface p-6 sm:p-8">
            <TripPlanView plan={plan} />
          </div>
        </div>
      </PageContainer>
    </>
  );
}