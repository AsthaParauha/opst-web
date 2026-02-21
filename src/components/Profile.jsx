import { useEffect, useState } from "react";
import "./profile.css";

function Profile() {

  const role = localStorage.getItem("user_role");
  console.log(role);
  const username = localStorage.getItem("username");
  console.log(username);

  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [message, setMessage] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);


  useEffect(() => {

    if (!role || !username) return;

    if (role === "professor") {
      fetch( `${import.meta.env.VITE_API_URL}/api/projects/?role=professor`)
        .then(res => res.json())
        .then(data => setProjects(data))
        .catch(err => console.error(err));
    }

    if (role === "student") {
      fetch(`${import.meta.env.VITE_API_URL}/api/projects/?role=student&username=${username}`)
        .then(res => res.json())
        .then(data => {
          if (data.message) {
            setMessage(data.message);
          } else {
            setProject(data);
          }
        })
        .catch(err => console.error(err));
    }

  }, [role, username]);

  
  const handleUpdate = (id, updatedProject) => {
    fetch(`${import.meta.env.VITE_API_URL}/api/projects/update/${id}/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedProject)
    })
      .then(res => res.json())
      .then(data => alert(data.message))
      .catch(err => console.error(err));
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("username", username);
    formData.append("project_file", file);

    fetch(`${import.meta.env.VITE_API_URL}/api/projects/submit/`, {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        window.location.reload();
      })
      .catch(err => console.error(err));
  };


  return (
    <div className="profile-container">
      <h1>Welcome, { username }</h1>
      {/* <h4>{}</h4> */}
      {role === "professor" && (
        <div>

          <table className="project-table" border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Title</th>
                <th>Student</th>
                <th>Roll</th>
                <th>Marks</th>
                <th>Checked</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(project => (
                <tr key={project.id}>
                  <td>{project.title}</td>
                  <td>{project.student_name}</td>
                  <td>{project.roll_number}</td>

                  <td>
                    <input
                      type="number"
                      defaultValue={project.marks || ""}
                      onChange={(e) =>
                        project.marks = e.target.value
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="checkbox"
                      defaultChecked={project.is_checked}
                      onChange={(e) =>
                        project.is_checked = e.target.checked
                      }
                    />
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        handleUpdate(project.id, {
                          marks: project.marks,
                          is_checked: project.is_checked
                        })
                      }
                    >
                      Update
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {role === "student" && (
        <div>
          
          {project ? (
            <div className="card">
              <h2>Your Submitted Project</h2>
              <p><b>Title:</b> {project.title}</p>
              {/* <p><b>Submitted At:</b> {project.submitted_at}</p> */}
              <p><b>Checked:</b> {project.is_checked ? "Yes" : "No"}</p>
              <p><b>Marks:</b> {project.marks || "Not Given Yet"}</p>
            </div>
          ) : (
            <div className="card">
              <h2>Submit Your Project</h2>

              <a
                href={`${import.meta.env.VITE_API_URL}/media/templates/project_template.pptx`} download>
                Download Template
              </a>

              <h3 style={{color:'red'}}>Alert ! Pay attention to the file you are uploading, you can only submit your project once.</h3>

              <form onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    placeholder="Project Title"
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    required
                  />
                </div>

                <button type="submit">Submit Project</button>
              </form>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default Profile;