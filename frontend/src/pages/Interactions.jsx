
import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";

function Interactions() {
    const emptyForm = {
        customer: "",
        type: "Call",
        description: "",
        interactionDate: ""
    };

    const [interactions, setInteractions] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formError, setFormError] = useState("");
    const [formData, setFormData] = useState(emptyForm);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const [interactionResponse, customerResponse] =
                await Promise.all([
                    api.get("/interactions"),
                    api.get("/customers")
                ]);

            setInteractions(interactionResponse.data.data);
            setCustomers(customerResponse.data.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load interactions"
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

    const openEditForm = (interaction) => {
        setEditingId(interaction._id);

        setFormData({
            customer: interaction.customer?._id || "",
            type: interaction.type || "Call",
            description: interaction.description || "",
            interactionDate: interaction.interactionDate
                ? interaction.interactionDate.substring(0, 10)
                : ""
        });

        setFormError("");
        setShowForm(true);
    };


const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    // Validate customer
    if (!formData.customer) {
        setFormError("Please select a customer.");
        return;
    }

    // Validate interaction type
    if (!formData.type) {
        setFormError("Please select an interaction type.");
        return;
    }

    // Validate description
    if (!formData.description.trim()) {
        setFormError("Interaction description is required.");
        return;
    }

    // Validate interaction date
    if (!formData.interactionDate) {
        setFormError("Please select an interaction date.");
        return;
    }

    try {
        const payload = {
            ...formData,
            description: formData.description.trim()
        };

        if (editingId) {
            await api.put(`/interactions/${editingId}`, payload);
        } else {
            await api.post("/interactions", payload);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData({ ...emptyForm });

        await fetchData();

    } catch (err) {
        setFormError(
            err.response?.data?.message ||
            "Unable to save interaction"
        );
    }
};


    const handleDelete = async (interactionId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this interaction?"
        );

        if (!confirmDelete) return;

        try {
            setError("");

            await api.delete(`/interactions/${interactionId}`);

            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete interaction"
            );
        }
    };

    return (
        <div className="interactions-page">

            <div className="interactions-heading">
                <div>
                    <h1>Interaction Management</h1>
                    <p>Track customer calls, emails and meetings.</p>
                </div>

                <button
                    className="add-interaction-btn"
                    onClick={openAddForm}
                >
                    <Plus size={18} />
                    Add Interaction
                </button>
            </div>

            {showForm && (
                <div className="interaction-form-card">

                    <div className="interaction-form-header">
                        <h2>
                            {editingId
                                ? "Edit Interaction"
                                : "Add New Interaction"}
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
                        <div className="interaction-form-grid">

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
                                <label>Interaction Type *</label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Call">Call</option>
                                    <option value="Email">Email</option>
                                    <option value="Meeting">Meeting</option>
                                </select>
                            </div>

                            <div className="form-group full-width">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe the interaction..."
                                    rows="4"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Interaction Date *</label>
                                <input
                                    type="date"
                                    name="interactionDate"
                                    value={formData.interactionDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        {formError && (
                            <p className="form-error">{formError}</p>
                        )}

                        <div className="interaction-form-actions">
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
                                {editingId
                                    ? "Update Interaction"
                                    : "Save Interaction"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <p className="customer-count">
                Total Interactions: {interactions.length}
            </p>

            {loading && <p>Loading interactions...</p>}
            {error && <p className="form-error">{error}</p>}

            {!loading && !error && (
                <div className="customer-table-card">

                    {interactions.length === 0 ? (
                        <p>No interactions found. Add your first interaction.</p>
                    ) : (
                        <table className="customer-table">
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Type</th>
                                    <th>Description</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {interactions.map((interaction) => (
                                    <tr key={interaction._id}>
                                        <td>
                                            {interaction.customer?.name || "Unknown"}
                                        </td>

                                        <td>{interaction.type}</td>

                                        <td>{interaction.description}</td>

                                        <td>
                                            {new Date(
                                                interaction.interactionDate
                                            ).toLocaleDateString("en-IN")}
                                        </td>

                                        <td>
                                            <div className="customer-actions">
                                                <button
                                                    type="button"
                                                    className="edit-customer-btn"
                                                    onClick={() =>
                                                        openEditForm(interaction)
                                                    }
                                                >
                                                    <Pencil size={15} />
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className="delete-customer-btn"
                                                    onClick={() =>
                                                        handleDelete(interaction._id)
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

export default Interactions;
