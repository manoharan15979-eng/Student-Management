
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, Pencil, Plus, Search, Trash2, Users, X } from "lucide-react";
import { useStudents } from "../data/studentContext";
import StudentAvatar from "../components/StudentAvatar";

const emptyStudent = {
  name: "",
  email: "",
  phone: "",
  course: "",
  year: "1st Year",
  status: "Active",
  profilePicture: "",
};

function resizeProfilePicture(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read the selected image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("The selected file is not a valid image."));
      image.onload = () => {
        const maxDimension = 400;
        const scale = Math.min(
          1,
          maxDimension / Math.max(image.naturalWidth, image.naturalHeight)
        );
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.naturalWidth * scale);
        canvas.height = Math.round(image.naturalHeight * scale);

        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Unable to process the selected image."));
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };

      if (typeof reader.result !== "string") {
        reject(new Error("Unable to read the selected image."));
        return;
      }
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function getStudentFormData(student) {
  if (!student) return emptyStudent;

  return {
    name: student.name,
    email: student.email,
    phone: student.phone,
    course: student.course,
    year: student.year,
    status: student.status,
    profilePicture: student.profilePicture || "",
  };
}

function Students() {
  const { students, addStudent, updateStudent, deleteStudent } = useStudents();
  const location = useLocation();
  const navigate = useNavigate();
  const requestedStudent = students.find(
    (student) => student.id === location.state?.editStudentId
  );
  const [search, setSearch] = useState("");
  const [formMode, setFormMode] = useState(requestedStudent ? "edit" : null);
  const [editingId, setEditingId] = useState(requestedStudent?.id || null);
  const [formData, setFormData] = useState(() =>
    getStudentFormData(requestedStudent)
  );
  const [formReturnTo, setFormReturnTo] = useState(
    requestedStudent ? location.state.returnTo || null : null
  );
  const [photoError, setPhotoError] = useState("");
  const [isPhotoProcessing, setPhotoProcessing] = useState(false);
  const photoRequestId = useRef(0);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const nameInputRef = useRef(null);

  const normalizedSearch = search.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.id} ${student.course}`
      .toLowerCase()
      .includes(normalizedSearch)
  );

  const closeForm = useCallback(() => {
    photoRequestId.current += 1;
    setPhotoProcessing(false);
    const destination = formReturnTo;
    setFormMode(null);
    setFormReturnTo(null);
    if (destination) navigate(destination);
  }, [formReturnTo, navigate]);

  useEffect(() => {
    if (location.state?.editStudentId) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.pathname, location.state, navigate]);

  useEffect(() => {
    if (!formMode && !studentToDelete) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (formMode) {
          closeForm();
        } else {
          setStudentToDelete(null);
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeForm, formMode, studentToDelete]);

  useEffect(() => {
    if (formMode) nameInputRef.current?.focus();
  }, [formMode]);

  const openAddForm = () => {
    photoRequestId.current += 1;
    setEditingId(null);
    setFormData(emptyStudent);
    setFormReturnTo(null);
    setPhotoError("");
    setPhotoProcessing(false);
    setFormMode("add");
  };

  const openEditForm = (student) => {
    photoRequestId.current += 1;
    setEditingId(student.id);
    setFormData(getStudentFormData(student));
    setFormReturnTo(null);
    setPhotoError("");
    setPhotoProcessing(false);
    setFormMode("edit");
  };

  const handlePhotoChange = async (event) => {
    const requestId = ++photoRequestId.current;
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoProcessing(false);
      setPhotoError("Choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoProcessing(false);
      setPhotoError("Choose an image smaller than 5 MB.");
      return;
    }

    setPhotoError("");
    setPhotoProcessing(true);
    try {
      const profilePicture = await resizeProfilePicture(file);
      if (requestId !== photoRequestId.current) return;
      setFormData((currentData) => ({ ...currentData, profilePicture }));
    } catch (error) {
      if (requestId !== photoRequestId.current) return;
      console.error("Unable to process the student profile picture:", error);
      setPhotoError("This image could not be processed. Please choose another.");
    } finally {
      if (requestId === photoRequestId.current) setPhotoProcessing(false);
    }
  };

  const updateFormField = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const destination = formMode === "edit" ? formReturnTo : null;
    const studentData = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      course: formData.course.trim(),
    };

    if (formMode === "edit") {
      updateStudent(editingId, studentData);
    } else {
      addStudent(studentData);
    }

    setFormMode(null);
    setFormReturnTo(null);
    if (destination) navigate(destination);
  };

  const confirmDelete = () => {
    if (!studentToDelete) return;
    deleteStudent(studentToDelete.id);
    setStudentToDelete(null);
  };

  return (
    <div className="dashboard-page">
      <div className="student-page-heading">
        <div>
          <h2>All Students</h2>
          <p>Manage and view your registered students.</p>
        </div>
        <button
          className="primary-btn add-student-btn"
          type="button"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add Student
        </button>
      </div>

      <div className="content-card">
        <div className="search-box student-search">
          <Search size={18} />
          <input
            placeholder="Search by name, ID or course..."
            aria-label="Search students by name, ID or course"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="student-count">
          <Users size={18} />
          <span>
            {students.length} total{" "}
            {students.length === 1 ? "student" : "students"}
          </span>
          {normalizedSearch && (
            <span className="student-result-count">
              {filteredStudents.length} matching
            </span>
          )}
        </div>

        {filteredStudents.length > 0 ? (
          <div className="table-responsive student-admin-table">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>ID</th>
                  <th>COURSE</th>
                  <th>ACADEMIC YEAR</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-name">
                        <StudentAvatar
                          student={student}
                          className="student-avatar"
                        />
                        <div className="student-name-details">
                          <strong>{student.name}</strong>
                          <span>{student.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>{student.id}</td>
                    <td>{student.course}</td>
                    <td>{student.year}</td>
                    <td>
                      <span className={`status ${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="student-row-actions">
                        <Link
                          to={`/students/${student.id}`}
                          className="student-action-link"
                          aria-label={`View ${student.name}`}
                        >
                          <Eye size={16} />
                          View
                        </Link>
                        <button
                          className="student-action-button"
                          type="button"
                          aria-label={`Edit ${student.name}`}
                          onClick={() => openEditForm(student)}
                        >
                          <Pencil size={15} />
                          Edit
                        </button>
                        <button
                          className="student-action-button delete"
                          type="button"
                          aria-label={`Delete ${student.name}`}
                          onClick={() => setStudentToDelete(student)}
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <Users size={40} color="#3979f6" />
            <h3>{students.length ? "No Students Found" : "No Students Yet"}</h3>
            <p>
              {students.length
                ? "Try another name, student ID or course."
                : "Add a student to start building your student list."}
            </p>
          </div>
        )}

        {formMode && (
          <div
            className="student-modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeForm();
            }}
          >
            <section
              className="student-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="student-form-title"
            >
              <div className="student-modal-heading">
                <div>
                  <h3 id="student-form-title">
                    {formMode === "edit" ? "Edit Student" : "Add Student"}
                  </h3>
                  <p>Enter the student details below.</p>
                </div>
                <button
                  className="student-modal-close"
                  type="button"
                  aria-label="Close dialog"
                  onClick={closeForm}
                >
                  <X size={20} />
                </button>
              </div>

              <form className="student-form" onSubmit={handleSubmit}>
                <div className="student-photo-field">
                  <StudentAvatar
                    student={{
                      name: formData.name.trim() || "Student",
                      profilePicture: formData.profilePicture,
                    }}
                    className="student-avatar student-form-avatar"
                  />
                  <div className="student-photo-controls">
                    <label className="student-photo-label" htmlFor="student-photo">
                      Profile picture
                    </label>
                    <input
                      id="student-photo"
                      className="student-photo-input"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                    />
                    <small>
                      Image up to 5 MB. It will be resized automatically.
                    </small>
                    {formData.profilePicture && (
                      <button
                        className="student-photo-remove"
                        type="button"
                        onClick={() => {
                          photoRequestId.current += 1;
                          setPhotoProcessing(false);
                          setFormData((currentData) => ({
                            ...currentData,
                            profilePicture: "",
                          }));
                        }}
                      >
                        Remove photo
                      </button>
                    )}
                    {photoError && (
                      <span className="student-photo-error" role="alert">
                        {photoError}
                      </span>
                    )}
                  </div>
                </div>
                <label>
                  Full name
                  <input
                    ref={nameInputRef}
                    name="name"
                    value={formData.name}
                    onChange={updateFormField}
                    autoComplete="name"
                    required
                  />
                </label>
                <div className="student-form-row">
                  <label>
                    Email
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={updateFormField}
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label>
                    Phone
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={updateFormField}
                      autoComplete="tel"
                      required
                    />
                  </label>
                </div>
                <label>
                  Course
                  <input
                    name="course"
                    value={formData.course}
                    onChange={updateFormField}
                    required
                  />
                </label>
                <div className="student-form-row">
                  <label>
                    Academic year
                    <select
                      name="year"
                      value={formData.year}
                      onChange={updateFormField}
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                  </label>
                  <label>
                    Status
                    <select
                      name="status"
                      value={formData.status}
                      onChange={updateFormField}
                    >
                      <option>Active</option>
                      <option>Pending</option>
                    </select>
                  </label>
                </div>
                <div className="student-modal-actions">
                  <button
                    className="secondary-btn"
                    type="button"
                    onClick={closeForm}
                  >
                    Cancel
                  </button>
                  <button
                    className="primary-btn"
                    type="submit"
                    disabled={isPhotoProcessing}
                  >
                    {isPhotoProcessing
                      ? "Processing photo..."
                      : formMode === "edit"
                        ? "Save Changes"
                        : "Add Student"}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {studentToDelete && (
          <div
            className="student-modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setStudentToDelete(null);
              }
            }}
          >
            <section
              className="student-modal delete-confirmation"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-student-title"
              aria-describedby="delete-student-description"
            >
              <h3 id="delete-student-title">Delete student?</h3>
              <p id="delete-student-description">
                Delete {studentToDelete.name} ({studentToDelete.id})? This
                action cannot be undone.
              </p>
              <div className="student-modal-actions">
                <button
                  className="secondary-btn"
                  type="button"
                  onClick={() => setStudentToDelete(null)}
                >
                  Cancel
                </button>
                <button
                  className="danger-btn"
                  type="button"
                  onClick={confirmDelete}
                >
                  Delete Student
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;
