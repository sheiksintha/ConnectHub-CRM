
import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";

function Leads() {
    const emptyForm = {
        customer: "",
        title: "",
        source: "Website",
        estimatedValue: "",
        status: "New",
        notes: ""
    };

    const [leads, setLeads] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [statusFilter, setStatusFilter] = useState("");
    const [sourceFilter, setSourceFilter] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formError, setFormError] = useState("");
    const [formData, setFormData] = useState(emptyForm);

    
const fetchData = async (
    status = statusFilter,
    source = sourceFilter
) => {
    try {
        setLoading(true);
        setError("");

        const [leadResponse, customerResponse] =
            await Promise.all([
                api.get("/leads", {
                    params: {
                        status: status || undefined,
                        source: source || undefined
                    }
                }),
                api.get("/customers")
            ]);

        setLeads(leadResponse.data.data);
        setCustomers(customerResponse.data.data);

    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Unable to load leads"
        );
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    fetchData();
}, []);


    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const openAddForm = () => {
        setEditingId(null);
        setFormData({ ...emptyForm });
        setFormError("");
        setShowForm(true);
    };

    const openEditForm = (lead) => {
        setEditingId(lead._id);

        setFormData({
            customer: lead.customer?._id || "",
            title: lead.title || "",
            source: lead.source || "Website",
            estimatedValue: lead.estimatedValue ?? "",
            status: lead.status || "New",
            notes: lead.notes || ""
        });

        setFormError("");
        setShowForm(true);
    };


const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    // Validate lead title
    if (!formData.title.trim()) {
        setFormError("Lead title is required.");
        return;
    }

    // Validate customer
    if (!formData.customer) {
        setFormError("Please select a customer.");
        return;
    }

    // Validate estimated value
    const estimatedValue = Number(formData.estimatedValue);

    if (
        formData.estimatedValue === "" ||
        !Number.isFinite(estimatedValue) ||
        estimatedValue < 0
    ) {
        setFormError("Please enter a valid estimated value.");
        return;
    }

    try {
        const payload = {
            ...formData,
            title: formData.title.trim(),
            estimatedValue
        };

        if (editingId) {
            await api.put(`/leads/${editingId}`, payload);
        } else {
            await api.post("/leads", payload);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData({ ...emptyForm });

        await fetchData();

    } catch (err) {
        setFormError(
            err.response?.data?.message ||
            "Unable to save lead"
        );
    }
};


    const handleDelete = async (leadId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this lead?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            await api.delete(`/leads/${leadId}`);
            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete lead"
            );
        }
    };

    return (
        <div className="leads-page">

            <div className="leads-heading">
                <div>
                    <h1>Lead Management</h1>
                    <p>Track and manage your business opportunities.</p>
                </div>

                <button
                    className="add-lead-btn"
                    onClick={openAddForm}
                >
                    <Plus size={18} />
                    Add Lead
                </button>
            </div>

            {showForm && (
                <div className="lead-form-card">

                    <div className="lead-form-header">
                        <h2>
                            {editingId ? "Edit Lead" : "Add New Lead"}
                        </h2>

                        <button
                            type="button"
                            className="close-form-btn"
                            onClick={() => setShowForm(false)}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="lead-form-grid">

                            <div className="form-group">
                                <label>Customer *</label>
                                <select
                                    name="customer"
                                    value={formData.customer}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select Customer
                                    </option>

                                    {customers.map((customer) => (
                                        <option
                                            key={customer._id}
                                            value={customer._id}
                                        >
                                            {customer.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Lead Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter lead title"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Lead Source *</label>
                                <select
                                    name="source"
                                    value={formData.source}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Website">Website</option>
                                    <option value="LinkedIn">LinkedIn</option>
                                    <option value="Referral">Referral</option>
                                    <option value="Email">Email</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Estimated Value (₹) *</label>
                                <input
                                    type="number"
                                    name="estimatedValue"
                                    value={formData.estimatedValue}
                                    onChange={handleChange}
                                    placeholder="Enter estimated value"
                                    min="0"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Lead Status *</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="New">New</option>
                                    <option value="Contacted">Contacted</option>
                                    <option value="Qualified">Qualified</option>
                                    <option value="Converted">Converted</option>
                                    <option value="Lost">Lost</option>
                                </select>
                            </div>

                            <div className="form-group full-width">
                                <label>Notes</label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    placeholder="Enter additional notes"
                                    rows="3"
                                />
                            </div>

                        </div>

                        {formError && (
                            <p className="form-error">{formError}</p>
                        )}

                        <div className="lead-form-actions">
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-customer-btn"
                            >
                                {editingId ? "Update Lead" : "Save Lead"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <p className="customer-count">
                Total Leads: {leads.length}
            </p>

<div className="lead-filters">

    <select
        value={statusFilter}
        onChange={(event) => {
            const value = event.target.value;
            setStatusFilter(value);
            fetchData(value, sourceFilter);
        }}
    >
        <option value="">All Statuses</option>
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
        <option value="Converted">Converted</option>
        <option value="Lost">Lost</option>
    </select>

    <select
        value={sourceFilter}
        onChange={(event) => {
            const value = event.target.value;
            setSourceFilter(value);
            fetchData(statusFilter, value);
        }}
    >
        <option value="">All Sources</option>
        <option value="Website">Website</option>
        <option value="LinkedIn">LinkedIn</option>
        <option value="Referral">Referral</option>
        <option value="Email">Email</option>
        <option value="Other">Other</option>
    </select>

</div>


            {loading && <p>Loading leads...</p>}
            {error && <p className="form-error">{error}</p>}

            {!loading && !error && (
                <div className="customer-table-card">

                    {leads.length === 0 ? (
                        <p>No leads found. Add your first lead.</p>
                    ) : (
                        <table className="customer-table">
                            <thead>
                                <tr>
                                    <th>Lead Title</th>
                                    <th>Customer</th>
                                    <th>Source</th>
                                    <th>Value</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {leads.map((lead) => (
                                    <tr key={lead._id}>
                                        <td>{lead.title}</td>
                                        <td>
                                            {lead.customer?.name || "Unknown"}
                                        </td>
                                        <td>{lead.source}</td>
                                        <td>
                                            ₹{Number(
                                                lead.estimatedValue
                                            ).toLocaleString("en-IN")}
                                        </td>
                                        <td>{lead.status}</td>

                                        <td>
                                            <div className="customer-actions">
                                                <button
                                                    type="button"
                                                    className="edit-customer-btn"
                                                    onClick={() =>
                                                        openEditForm(lead)
                                                    }
                                                >
                                                    <Pencil size={15} />
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className="delete-customer-btn"
                                                    onClick={() =>
                                                        handleDelete(lead._id)
                                                    }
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
                    )}
                </div>
            )}

        </div>
    );
}

export default Leads;
