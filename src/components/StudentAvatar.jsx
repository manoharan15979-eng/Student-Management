function StudentAvatar({ student, className }) {
  const initials = student.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div
      className={className}
      role="img"
      aria-label={`${student.name} profile picture`}
    >
      <span aria-hidden="true">{initials}</span>
      {student.profilePicture && (
        <img
          key={student.profilePicture}
          src={student.profilePicture}
          alt=""
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      )}
    </div>
  );
}

export default StudentAvatar;
