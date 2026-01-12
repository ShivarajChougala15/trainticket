import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const UserDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('General');
    const [priority, setPriority] = useState('medium');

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:20000/api/complaints',
                { title, description, category, priority },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('Complaint raised successfully');
            setTitle('');
            setDescription('');
            fetchComplaints();
        } catch (error) {
            console.error(error);
            alert('Failed to raise complaint');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="container mx-auto p-6">
                <h2 className="text-2xl font-bold mb-4">Raise a Complaint</h2>
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md mb-8">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="mb-4">
                            <label className="block text-gray-700">Title</label>
                            <input type="text" className="w-full border p-2 rounded mt-1" value={title} onChange={(e) => setTitle(e.target.value)} required />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700">Category</label>
                            <input type="text" className="w-full border p-2 rounded mt-1" value={category} onChange={(e) => setCategory(e.target.value)} required />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Description</label>
                        <textarea className="w-full border p-2 rounded mt-1" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Priority</label>
                        <select className="w-full border p-2 rounded mt-1" value={priority} onChange={(e) => setPriority(e.target.value)}>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Submit Complaint</button>
                </form>

                <h2 className="text-2xl font-bold mb-4">Your Complaints</h2>
                <div className="bg-white p-6 rounded shadow-md">
                    {complaints.length === 0 ? <p>No complaints found.</p> : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr>
                                    <th className="border-b p-2">Title</th>
                                    <th className="border-b p-2">Category</th>
                                    <th className="border-b p-2">Priority</th>
                                    <th className="border-b p-2">Status</th>
                                    <th className="border-b p-2">Admin Response</th>
                                    <th className="border-b p-2">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {complaints.map((c) => (
                                    <tr key={c._id} className="hover:bg-gray-50">
                                        <td className="border-b p-2">{c.title}</td>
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
                                        <td className="border-b p-2">{c.adminResponse || '-'}</td>
                                        <td className="border-b p-2">{new Date(c.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
