import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Eye,
  GraduationCap,
  UserCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useStudents } from "../data/studentContext";
import StudentAvatar from "../components/StudentAvatar";

const enrollmentTrend = [
  { month: "Jun", count: 2 },
  { month: "Jul", count: 3 },
  { month: "Aug", count: 2 },
  { month: "Sep", count: 4 },
  { month: "Oct", count: 3 },
  { month: "Nov", count: 4 },
];

const courseColors = ["#3478f6", "#8b5cf6", "#00a978", "#f59e0b"];
const enrollmentMaximum = Math.max(...enrollmentTrend.map(({ count }) => count));
const chartCircumference = 2 * Math.PI * 42;

function Home() {
  const { students } = useStudents();
  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;
  const pendingStudents = students.filter(
    (student) => student.status === "Pending"
  ).length;
  const totalCourses = new Set(students.map((student) => student.course)).size;
  const courseCounts = students.reduce((counts, student) => {
    counts[student.course] = (counts[student.course] || 0) + 1;
    return counts;
  }, {});
  const courseDistribution = Object.entries(courseCounts).map(
    ([course, count], index) => ({
      course,
      count,
      color: courseColors[index % courseColors.length],
    })
  );
  const statusDistribution = [
    { status: "Active", count: activeStudents, color: "#00a978" },
    { status: "Pending", count: pendingStudents, color: "#f59e0b" },
  ];

  const statistics = [
    {
      title: "Total Students",
      value: students.length,
      detail: "Registered records",
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Students",
      value: activeStudents,
      detail: "Currently active",
      icon: UserCheck,
      color: "green",
    },
    {
      title: "Pending Students",
      value: pendingStudents,
      detail: "Awaiting review",
      icon: Clock3,
      color: "orange",
    },
    {
      title: "Total Courses",
      value: totalCourses,
      detail: "Across student records",
      icon: BookOpen,
      color: "purple",
    },
  ];

  let courseOffset = 0;

  return (
    <div className="home-content">
      <section className="welcome-banner">
        <div>
          <span className="banner-label">STUDENT MANAGEMENT SYSTEM</span>
          <h1>Welcome back, Admin!</h1>
          <p>
            Manage student records, track enrollment, and keep your institution
            moving forward.
          </p>
        </div>
        <GraduationCap className="banner-icon" aria-hidden="true" />
      </section>

      <section className="overview-section" aria-labelledby="overview-title">
        <div className="section-heading">
          <h2 id="overview-title">Overview</h2>
          <p>Current student and course summary.</p>
        </div>

        <div className="stats-grid">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <article className="stat-card" key={item.title}>
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={23} />
                </div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <div className="stat-change">
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span>{item.detail}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="analytics-section" aria-labelledby="analytics-title">
        <div className="section-heading">
          <h2 id="analytics-title">Dashboard Analytics</h2>
          <p>Enrollment and student distribution at a glance.</p>
        </div>

        <div className="analytics-grid">
          <article className="analytics-card enrollment-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Student Enrollment</h3>
                <p>Monthly trend</p>
              </div>
              <span className="chart-period">Last 6 months</span>
            </div>
            <div
              className="enrollment-chart"
              role="img"
              aria-label="Illustrative monthly enrollment trend for the last six months"
            >
              {enrollmentTrend.map(({ month, count }) => (
                <div className="enrollment-column" key={month}>
                  <span className="enrollment-value">{count}</span>
                  <div className="enrollment-bar-track">
                    <span
                      className="enrollment-bar"
                      style={{
                        height: `${(count / enrollmentMaximum) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="enrollment-month">{month}</span>
                </div>
              ))}
            </div>
            <p className="chart-note">
              Sample trend; registration dates are not available in the current
              records.
            </p>
          </article>

          <article className="analytics-card course-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Course Distribution</h3>
                <p>Students by course</p>
              </div>
            </div>
            <div className="course-chart-layout">
              <svg
                className="course-donut"
                viewBox="0 0 120 120"
                role="img"
                aria-label={`${totalCourses} courses across ${students.length} student records`}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#edf1f7"
                  strokeWidth="14"
                />
                {courseDistribution.map(({ course, count, color }) => {
                  const segmentLength =
                    students.length > 0
                      ? (count / students.length) * chartCircumference
                      : 0;
                  const segment = (
                    <circle
                      key={course}
                      cx="60"
                      cy="60"
                      r="42"
                      fill="none"
                      stroke={color}
                      strokeWidth="14"
                      strokeDasharray={`${segmentLength} ${chartCircumference}`}
                      strokeDashoffset={-courseOffset}
                      transform="rotate(-90 60 60)"
                    />
                  );
                  courseOffset += segmentLength;
                  return segment;
                })}
                <text className="donut-total" x="60" y="58" textAnchor="middle">
                  {students.length}
                </text>
                <text
                  className="donut-label"
                  x="60"
                  y="74"
                  textAnchor="middle"
                >
                  Students
                </text>
              </svg>
              <ul className="course-legend">
                {courseDistribution.map(({ course, count, color }) => (
                  <li key={course}>
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <span className="legend-course">{course}</span>
                    <strong>{count}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="analytics-card status-card">
            <div className="analytics-card-heading">
              <div>
                <h3>Student Status</h3>
                <p>Current records</p>
              </div>
            </div>
            <div className="status-chart">
              {statusDistribution.map(({ status, count, color }) => (
                <div className="status-chart-item" key={status}>
                  <div className="status-chart-label">
                    <span>
                      <span
                        className="legend-dot"
                        style={{ backgroundColor: color }}
                        aria-hidden="true"
                      />
                      {status}
                    </span>
                    <strong>{count}</strong>
                  </div>
                  <div className="status-bar-track">
                    <span
                      className="status-bar"
                      style={{
                        width: `${
                          students.length > 0
                            ? (count / students.length) * 100
                            : 0
                        }%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="status-chart-total">
              <span>Total student records</span>
              <strong>{students.length}</strong>
            </div>
          </article>
        </div>
      </section>

      <section className="recent-section">
        <div className="recent-heading">
          <div>
            <h2>Recent Students</h2>
            <p>Latest student records in your institution.</p>
          </div>
          <Link className="view-all-btn" to="/students">
            View All
          </Link>
        </div>

        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Course</th>
                <th>Academic Year</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-profile">
                      <StudentAvatar
                        student={student}
                        className="student-avatar"
                      />
                      <strong>{student.name}</strong>
                    </div>
                  </td>
                  <td>{student.id}</td>
                  <td>{student.course}</td>
                  <td>{student.year}</td>
                  <td>
                    <span
                      className={`status-badge ${student.status.toLowerCase()}`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <Link
                      className="view-link"
                      to={`/students/${student.id}`}
                      aria-label={`View ${student.name}`}
                    >
                      <Eye size={16} aria-hidden="true" />
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Home;
