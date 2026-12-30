import { courses, courseCategories } from "@/data/courses";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const db = getDb();
  const dbCount = db ? await db.course.count().catch(() => null) : null;

  const byCategory = courseCategories
    .filter((cat) => cat.id !== "all")
    .map((cat) => ({
      ...cat,
      count: courses.filter((c) => c.category === cat.id).length,
    }));
  const withLogos = courses.filter((c) => c.logo).length;

  return (
    <>
      <h1>Courses</h1>
      <p className="admin-sub">
        {courses.length} courses in the catalogue ({withLogos} with real
        brand/project logos, {courses.length - withLogos} with generic subject
        icons).{" "}
        {dbCount === null
          ? "Database mirror not available — run npm run db:seed after migrations."
          : `${dbCount} courses mirrored in the database.`}
      </p>

      <div className="admin-cards">
        {byCategory.map((cat) => (
          <div key={cat.id} className="admin-card">
            <b>{cat.count}</b>
            <span>{cat.en}</span>
          </div>
        ))}
      </div>

      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Category</th>
              <th>Logo</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.name}>
                <td>
                  <b>{course.name}</b>
                </td>
                <td>{course.category}</td>
                <td>{course.logo ?? `icon: ${course.icon ?? "—"}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
