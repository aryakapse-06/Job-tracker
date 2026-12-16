import { useEffect, useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [form, setForm] = useState({
        company: "",
        position: "",
        location: "",
        salary: "",
        status: "Applied"
    });

    const [editingId, setEditingId] = useState(null);

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const fetchJobs = async () => {
        try {
            const response = await api.get("/jobs");
            setJobs(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await api.put(`/jobs/${editingId}`, form);
            } else {
                await api.post("/jobs", form);
            }

            setForm({
                company: "",
                position: "",
                location: "",
                salary: "",
                status: "Applied"
            });

            setEditingId(null);
            fetchJobs();

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const handleEdit = (job) => {
        setForm({
            company: job.company,
            position: job.position,
            location: job.location || "",
            salary: job.salary || "",
            status: job.status
        });

        setEditingId(job._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this job?")) {
            await api.delete(`/jobs/${id}`);
            fetchJobs();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const filteredJobs = jobs.filter((job) => {
        const matchesSearch =
            job.company.toLowerCase().includes(search.toLowerCase()) ||
            job.position.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || job.status === filter;

        return matchesSearch && matchesFilter;
    });

    const count = (status) =>
        jobs.filter((job) => job.status === status).length;

    return (
        <div className="dashboard">

            <nav className="navbar">
                <h2>JobTrack</h2>

                <div>
                    <span>Welcome, {user.name}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </nav>

            <div className="dashboard-content">

                <h1>Job Application Dashboard</h1>
                <p>Manage and track your job applications.</p>

                <div className="stats">

                    <div className="stat-card">
                        <h3>Total Applications</h3>
                        <h2>{jobs.length}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Applied</h3>
                        <h2>{count("Applied")}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Interviews</h3>
                        <h2>{count("Interview")}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Selected</h3>
                        <h2>{count("Selected")}</h2>
                    </div>

                </div>

                <div className="job-form">
                    <h2>{editingId ? "Edit Job" : "Add New Job"}</h2>

                    <form onSubmit={handleSubmit}>

                        <input
                            name="company"
                            placeholder="Company Name"
                            value={form.company}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="position"
                            placeholder="Job Position"
                            value={form.position}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="location"
                            placeholder="Location"
                            value={form.location}
                            onChange={handleChange}
                        />

                        <input
                            name="salary"
                            placeholder="Expected Salary"
                            value={form.salary}
                            onChange={handleChange}
                        />

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option>Applied</option>
                            <option>Interview</option>
                            <option>Selected</option>
                            <option>Rejected</option>
                        </select>

                        <button type="submit">
                            {editingId ? "Update Job" : "Add Job"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingId(null);
                                    setForm({
                                        company: "",
                                        position: "",
                                        location: "",
                                        salary: "",
                                        status: "Applied"
                                    });
                                }}
                            >
                                Cancel
                            </button>
                        )}

                    </form>
                </div>

                <div className="job-list">

                    <h2>Your Applications</h2>

                    <div className="filters">
                        <input
                            placeholder="Search company or position..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option>All</option>
                            <option>Applied</option>
                            <option>Interview</option>
                            <option>Selected</option>
                            <option>Rejected</option>
                        </select>
                    </div>

                    {filteredJobs.length === 0 ? (
                        <p>No job applications found.</p>
                    ) : (
                        filteredJobs.map((job) => (
                            <div className="job-card" key={job._id}>

                                <div>
                                    <h3>{job.position}</h3>
                                    <p>{job.company}</p>
                                    <p>{job.location}</p>
                                    <p>Salary: {job.salary || "Not specified"}</p>
                                    <span className={`status ${job.status.toLowerCase()}`}>
                                        {job.status}
                                    </span>
                                </div>

                                <div className="job-actions">
                                    <button onClick={() => handleEdit(job)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(job._id)}>
                                        Delete
                                    </button>
                                </div>

                            </div>
                        ))
                    )}

                </div>

            </div>
        </div>
    );
}

export default Dashboard;