import { useEffect, useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";

function Customers() {
    const emptyForm = {
        name: "",
        email: "",
        phone: "",
        company: "",
        address: ""
    };

    const [customers, setCustomers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formError, setFormError] = useState("");
    const [formData, setFormData] = useState(emptyForm);


    

const fetchCustomers = async (searchTerm = "") => {
    try {
        setLoading(true);
        setError("");

        const response = await api.get("/customers", {
            params: { search: searchTerm }
        });

        setCustomers(response.data.data);

    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Unable to load customers"
        );
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    fetchCustomers(search);
}, [search]);

    // Handle form input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Open Add Customer form
    const openAddForm = () => {
        setEditingId(null);
        setFormData({ ...emptyForm });
        setFormError("");
        setShowForm(true);
    };

    // Open Edit Customer form
    const openEditForm = (customer) => {
        setEditingId(customer._id);

        setFormData({
            name: customer.name || "",
            email: customer.email || "",
            phone: customer.phone || "",
            company: customer.company || "",
            address: customer.address || ""
        });

        setFormError("");
        setShowForm(true);
    };

   
const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    // Validate customer name
    if (!formData.name.trim()) {
        setFormError("Customer name is required.");
        return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
        setFormError("Please enter a valid email address.");
        return;
    }

    // Validate phone number
    const phoneDigits = formData.phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        setFormError("Please enter a valid phone number (7–15 digits).");
        return;
    }

    try {
        if (editingId) {
            await api.put(`/customers/${editingId}`, formData);
        } else {
            await api.post("/customers", formData);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData({ ...emptyForm });

        await fetchCustomers(search);

    } catch (err) {
        setFormError(
            err.response?.data?.message ||
            "Unable to save customer"
        );
    }
};


    // Delete customer
    const handleDelete = async (customerId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmDelete) return;

        try {
            setError("");

            await api.delete(`/customers/${customerId}`);

            await fetchCustomers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete customer"
            );
        }
    };

    return (
        <div className="customers-page">

            {/* Page heading */}
            <div className="customers-heading">
                <div>
                    <h1>Customer Management</h1>
                    <p>Manage your customers from one place.</p>
                </div>

<div className="customer-search">
    <input
        type="text"
        placeholder="Search by name, email or phone..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
    />
</div>
                <button
                    className="add-customer-btn"
                    onClick={openAddForm}
                >
                    <Plus size={18} />
                    Add Customer
                </button>
            </div>

            {/* Add / Edit form */}
            {showForm && (
                <div className="customer-form-card">

                    <div className="customer-form-header">
                        <h2>
                            {editingId
                                ? "Edit Customer"
                                : "Add New Customer"}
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
                        <div className="customer-form-grid">

                            <div className="form-group">
                                <label>Customer Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter customer name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Company</label>
                                <input
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Enter company name"
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter address"
                                    rows="3"
                                />
                            </div>

                        </div>

                        {formError && (
                            <p className="form-error">{formError}</p>
                        )}

                        <div className="customer-form-actions">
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
                                    ? "Update Customer"
                                    : "Save Customer"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Customer count */}
            <p className="customer-count">
                Total Customers: {customers.length}
            </p>

            {loading && <p>Loading customers...</p>}

            {error && <p className="form-error">{error}</p>}

            {/* Customer table */}
            {!loading && !error && (
                <div className="customer-table-card">

                    {customers.length === 0 ? (
                        <p>No customers found.</p>
                    ) : (
                        <table className="customer-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Company</th>
                                    <th>Address</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {customers.map((customer) => (
                                    <tr key={customer._id}>
                                        <td>{customer.name}</td>
                                        <td>{customer.email}</td>
                                        <td>{customer.phone}</td>
                                        <td>{customer.company || "-"}</td>
                                        <td>{customer.address || "-"}</td>

                                        <td>
                                            <div className="customer-actions">

                                                <button
                                                    type="button"
                                                    className="edit-customer-btn"
                                                    onClick={() =>
                                                        openEditForm(customer)
                                                    }
                                                >
                                                    <Pencil size={15} />
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className="delete-customer-btn"
                                                    onClick={() =>
                                                        handleDelete(customer._id)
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

export default Customers;
