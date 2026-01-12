import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState('all');
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await axios.get('http://localhost:20000/api/complaints', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setComplaints(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateStatus = async (id, status, currentResponse) => {
        const adminResponse = prompt("Enter response (optional):", currentResponse || "");
        if (adminResponse === null) return; // Cancelled

        try {
            await axios.patch(`http://localhost:20000/api/complaints/${id}`,
                { status, adminResponse },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchComplaints();
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    const filteredComplaints = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="container mx-auto p-6">
                <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>

                <div className="mb-4">
                    <span className="mr-2 font-bold">Filter By Status:</span>
                    {['all', 'pending', 'in-progress', 'resolved', 'rejected'].map(s => (
                        <button
                            key={s}
                            onClick={() => setFilter(s)}
                            className={`mr-2 px-3 py-1 rounded capitalize ${filter === s ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                        >
                            {s}
                        </button>
                    ))}
                </div>

                <div className="bg-white p-6 rounded shadow-md overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr>
                                <th className="border-b p-2">Details</th>
                                <th className="border-b p-2">User</th>
                                <th className="border-b p-2">Category</th>
                                <th className="border-b p-2">Priority</th>
                                <th className="border-b p-2">Status</th>
                                <th className="border-b p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredComplaints.map((c) => (
                                <tr key={c._id} className="hover:bg-gray-50">
                                    <td className="border-b p-2">
                                        <div className="font-bold">{c.title}</div>
                                        <div className="text-sm text-gray-600">{c.description}</div>
                                        {c.adminResponse && <div className="text-sm text-blue-600 mt-1">Response: {c.adminResponse}</div>}
                                    </td>
                                    <td className="border-b p-2">
                                        <div>{c.user?.name}</div>
                                        <div className="text-xs text-gray-500">{c.user?.email}</div>
                                    </td>
                                    <td className="border-b p-2">{c.category}</td>
                                    <td className="border-b p-2">
                                        <span className={`px-2 py-1 rounded text-xs text-white ${c.priority === 'high' ? 'bg-red-500' : c.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                                            {c.priority.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="border-b p-2">
                                        <span className={`px-2 py-1 rounded text-xs text-white ${c.status === 'resolved' ? 'bg-green-500' : c.status === 'rejected' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                                            {c.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="border-b p-2">
                                        <select
                                            className="border p-1 rounded"
                                            value={c.status}
                                            onChange={(e) => handleUpdateStatus(c._id, e.target.value, c.adminResponse)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="in-progress">In Progress</option>
                                            <option value="resolved">Resolved</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
