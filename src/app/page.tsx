import {
  GraduationCap,
  Mail,
  Phone,
  User,
  Calendar,
} from "lucide-react";
import { InfoCard } from "@/components/ui/InfoCard";
import { PROFILE } from "@/lib/constants";

/** Home page with moderator profile cards. */
export default function HomePage() {
  return (
    <div className="px-6 py-10">
      <header className="mb-10">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Welcome, {PROFILE.name.split(" ")[0]}
        </h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Your profile overview for the warehouse moderation system.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <InfoCard label="Name" value={PROFILE.name} icon={User} />
        <InfoCard label="Age" value={PROFILE.age} icon={Calendar} />
        <InfoCard label="Email Address" value={PROFILE.email} icon={Mail} />
        <InfoCard label="Phone Number" value={PROFILE.phone} icon={Phone} />
        <InfoCard
          label="University & Graduation"
          value={`${PROFILE.university} (${PROFILE.graduationYear})`}
          icon={GraduationCap}
        />
      </div>
    </div>
  );
}
