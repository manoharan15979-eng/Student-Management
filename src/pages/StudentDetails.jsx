
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  GraduationCap,
  Hash,
  Mail,
  Pencil,
  Phone,
  User,
} from "lucide-react";
import { useStudents } from "../data/studentContext";
import StudentAvatar from "../components/StudentAvatar";

function StudentDetails() {
  const { id } = useParams();
  const { students } = useStudents();
  const location = useLocation();
  const navigate = useNavigate();
  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <div className="not-found">
        <h1>404</h1>
        <h2>Student Not Found</h2>
        <p>This student record does not exist.</p>
        <Link to="/students" className="primary-btn">
          <ArrowLeft size={17} /> Back to Students
        </Link>
      </div>
    );
  }

  const enrollmentDate =
    student.enrolledOn && !Number.isNaN(Date.parse(student.enrolledOn))
      ? new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(
          new Date(student.enrolledOn)
        )
      : "Not recorded";

  return (
    <div className="dashboard-page">
      <div className="section-heading">
        <div>
          <h2>Student Profile</h2>
          <p>View individual student information.</p>
        </div>
      </div>

      <div className="content-card student-detail-card">
        <div className="student-profile-header">
          <StudentAvatar student={student} className="large-avatar" />
          <div>
            <h2>{student.name}</h2>
            <p>{student.id}</p>
            <span className={`status ${student.status.toLowerCase()}`}>
              {student.status} Student
            </span>
          </div>
          <div className="student-detail-actions">
            <button
              className="primary-btn"
              type="button"
              onClick={() =>
                navigate("/students", {
                  state: {
                    editStudentId: student.id,
                    returnTo: location.pathname,
                  },
                })
              }
            >
              <Pencil size={16} />
              Edit Profile
            </button>
            <Link to="/students" className="secondary-btn">
              <ArrowLeft size={16} />
              Back to Students
            </Link>
          </div>
        </div>

        <div className="student-info-grid">
          <div className="info-item">
            <User color="#3979f6" />
            <div>
              <small>Full Name</small>
              <strong>{student.name}</strong>
            </div>
          </div>

          <div className="info-item">
            <Mail color="#3979f6" />
            <div>
              <small>Email</small>
              <strong>{student.email}</strong>
            </div>
          </div>

          <div className="info-item">
            <GraduationCap color="#3979f6" />
            <div>
              <small>Course</small>
              <strong>{student.course}</strong>
            </div>
          </div>

          <div className="info-item">
            <Hash color="#3979f6" />
            <div>
              <small>Student ID</small>
              <strong>{student.id}</strong>
            </div>
          </div>

          <div className="info-item">
            <GraduationCap color="#3979f6" />
            <div>
              <small>Academic Year</small>
              <strong>{student.year}</strong>
            </div>
          </div>

          <div className="info-item">
            <Phone color="#3979f6" />
            <div>
              <small>Phone Number</small>
              <strong>{student.phone}</strong>
            </div>
          </div>
        </div>

        <section
          className="enrollment-information"
          aria-labelledby="enrollment-information-title"
        >
          <div>
            <h3 id="enrollment-information-title">Enrollment Information</h3>
            <p>Current registration details for this student.</p>
          </div>
          <div className="enrollment-information-item">
            <CalendarDays size={20} color="#3979f6" />
            <div>
              <small>Enrollment Date</small>
              <strong>{enrollmentDate}</strong>
              {!student.enrolledOn && (
                <span>Not available in the original student record.</span>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default StudentDetails;
