import React from "react";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { EnrolledHeroCard } from "@/components/dashboard/EnrolledHeroCard";
import { FavoritesCard } from "@/components/dashboard/FavoritesCard";
import { MiniCalendar } from "@/components/dashboard/MiniCalendar";
import { HoursSpentChart } from "@/components/dashboard/HoursSpentChart";
import { PerformanceGauge } from "@/components/dashboard/PerformanceGauge";
import { TodoListCard } from "@/components/dashboard/TodoListCard";
import { RecentClasses } from "@/components/dashboard/RecentClasses";
import { UpcomingLessons } from "@/components/dashboard/UpcomingLessons";
import { initialCourses, upcomingLessonsData } from "@/data/courses";
import { initialHoursSpent } from "@/data/analytics";

export default function DashboardPage() {
  const activeCourse = initialCourses[0];
  const enrolledCourses = initialCourses.slice(0, 3);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Welcome Greeting */}
      <WelcomeBanner />

      {/* 2. Top Metric Cards Row (3 Columns on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <EnrolledHeroCard course={activeCourse} />
        <FavoritesCard />
        <MiniCalendar />
      </div>

      {/* 3. Middle Analytics & Activity Row (3 Columns on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <HoursSpentChart data={initialHoursSpent} />
        <PerformanceGauge />
        <TodoListCard />
      </div>

      {/* 4. Bottom Classes & Live Schedule Row (2 Columns: 2/3 and 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <RecentClasses courses={enrolledCourses} />
        </div>
        <div className="lg:col-span-1">
          <UpcomingLessons lessons={upcomingLessonsData} />
        </div>
      </div>
    </div>
  );
}
