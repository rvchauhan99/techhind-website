import Link from "next/link";
import PhoneScreens from "./PhoneScreens";
import { phoneAppScreens } from "../data/platformHandbook";

export default function MobileApp() {
  return (
    <section className="py-14 sm:py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0d1b2e] mb-5">
            The Site Team Works <span className="gradient-text">From the Phone</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Leads, surveys, installation photos, payments, trips and expense claims, on Android and
            iPhone. The office sees the update on the same customer record.
          </p>
        </div>
        <PhoneScreens screens={phoneAppScreens} />
        <p className="mt-10 text-center">
          <Link
            href="/features/solar-field-team-app"
            className="font-semibold text-[#00662e] underline underline-offset-4"
          >
            See the field team app
          </Link>
        </p>
      </div>
    </section>
  );
}
