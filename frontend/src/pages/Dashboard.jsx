
import { useEffect, useState } from "react";

import {
    Users,
    Target,
    Award,
    CheckCircle
} from "lucide-react";

import StatCard from "../components/StatCard";
import api from "../services/api";

function Dashboard() {
    const [customers, setCustomers] = useState([]);
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                setError("");

                const [customerResponse, leadResponse] =
                    await Promise.all([
                        api.get("/customers"),
                        api.get("/leads")
                    ]);

                setCustomers(customerResponse.data.data);
                setLeads(leadResponse.data.data);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard data"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const qualifiedLeads = leads.filter(
        (lead) => lead.status === "Qualified"
    ).length;

    const convertedLeads = leads.filter(
        (lead) => lead.status === "Converted"
    ).length;

    const statistics = [
        {
            title: "Total Customers",
            value: customers.length,
            icon: <Users size={24} />,
            description: "Registered customers"
        },
        {
            title: "Total Leads",
            value: leads.length,
            icon: <Target size={24} />,
            description: "All sales opportunities"
        },
        {
            title: "Qualified Leads",
            value: qualifiedLeads,
            icon: <Award size={24} />,
            description: "Potential customers"
        },
        {
            title: "Converted Leads",
            value: convertedLeads,
            icon: <CheckCircle size={24} />,
            description: "Successfully converted"
        }
    ];

    if (loading) {
        return (
            <div className="dashboard">
                <h1>Dashboard</h1>
                <p>Loading dashboard data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard">
                <h1>Dashboard</h1>
                <p className="form-error">{error}</p>
            </div>
        );
    }

    return (
        <div className="dashboard">

            <div className="dashboard-heading">
                <div>
                    <h1>Dashboard</h1>
                    <p>
                        Welcome to your ConnectHub CRM overview.
                    </p>
                </div>
            </div>

            <div className="stats-grid">
                {statistics.map((item, index) => (
                    <StatCard
                        key={index}
                        title={item.title}
                        value={item.value}
                        icon={item.icon}
                        description={item.description}
                    />
                ))}
            </div>

            <div className="dashboard-sections">

                <div className="dashboard-panel">
                    <h3>Recent Customers</h3>

                    {customers.length === 0 ? (
                        <p>No customer records available yet.</p>
                    ) : (
                        customers.slice(0, 5).map((customer) => (
                            <div
                                className="dashboard-list-item"
                                key={customer._id}
                            >
                                <strong>{customer.name}</strong>
                                <span>{customer.email}</span>
                            </div>
                        ))
                    )}
                </div>

                <div className="dashboard-panel">
                    <h3>Recent Leads</h3>

                    {leads.length === 0 ? (
                        <p>No lead records available yet.</p>
                    ) : (
                        leads.slice(0, 5).map((lead) => (
                            <div
                                className="dashboard-list-item"
                                key={lead._id}
                            >
                                <strong>{lead.title}</strong>
                                <span>
                                    {lead.customer?.name || "Unknown customer"}
                                    {" — "}
                                    {lead.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
