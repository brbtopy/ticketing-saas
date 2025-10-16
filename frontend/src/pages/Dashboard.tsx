import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ticketAPI } from '../services/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: '',
    description: '',
    priority: 'Medium',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchTickets();
  }, [user, navigate]);

  const fetchTickets = async () => {
    try {
      const response = await ticketAPI.getAllTickets();
      setTickets(response.data);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    }
    setLoading(false);
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    try {
      await ticketAPI.createTicket(newTicket);
      setShowCreateModal(false);
      setNewTicket({ title: '', description: '', priority: 'Medium' });
      fetchTickets();
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  };

  const handleUpdateStatus = async (ticketId, newStatus) => {
    try {
      await ticketAPI.updateTicket(ticketId, { status: newStatus });
      fetchTickets();
    } catch (error) {
      console.error('Error updating ticket:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f59e0b';
      case 'InProgress': return '#3b82f6';
      case 'Resolved': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Low': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'High': return '#ef4444';
      default: return '#6b7280';
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>IT Support Dashboard</h1>
          <p style={styles.subtitle}>
            Welcome, {user?.firstName} {user?.lastName} ({user?.role})
          </p>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      <div style={styles.actions}>
        <button onClick={() => setShowCreateModal(true)} style={styles.createBtn}>
          + Create New Ticket
        </button>
      </div>

      <div style={styles.ticketsContainer}>
        {tickets.length === 0 ? (
          <p style={styles.noTickets}>No tickets found. Create your first ticket!</p>
        ) : (
          tickets.map((ticket) => (
            <div key={ticket.id} style={styles.ticketCard}>
              <div style={styles.ticketHeader}>
                <h3 style={styles.ticketTitle}>{ticket.title}</h3>
                <div style={styles.badges}>
                  <span style={{...styles.badge, background: getPriorityColor(ticket.priority)}}>
                    {ticket.priority}
                  </span>
                  <span style={{...styles.badge, background: getStatusColor(ticket.status)}}>
                    {ticket.status}
                  </span>
                </div>
              </div>
              
              <p style={styles.ticketDescription}>{ticket.description}</p>
              
              <div style={styles.ticketFooter}>
                <div style={styles.ticketMeta}>
                  <p style={styles.metaText}>
                    Created by: {ticket.userName} ({ticket.userEmail})
                  </p>
                  <p style={styles.metaText}>
                    {new Date(ticket.createdAt).toLocaleString()}
                  </p>
                </div>
                
                {user?.role === 'Admin' && (
                  <div style={styles.statusButtons}>
                    {ticket.status !== 'Pending' && (
                      <button
                        onClick={() => handleUpdateStatus(ticket.id, 'Pending')}
                        style={{...styles.statusBtn, background: '#f59e0b'}}
                      >
                        Pending
                      </button>
                    )}
                    {ticket.status !== 'InProgress' && (
                      <button
                        onClick={() => handleUpdateStatus(ticket.id, 'InProgress')}
                        style={{...styles.statusBtn, background: '#3b82f6'}}
                      >
                        In Progress
                      </button>
                    )}
                    {ticket.status !== 'Resolved' && (
                      <button
                        onClick={() => handleUpdateStatus(ticket.id, 'Resolved')}
                        style={{...styles.statusBtn, background: '#10b981'}}
                      >
                        Resolved
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {showCreateModal && (
        <div style={styles.modalOverlay} onClick={() => setShowCreateModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>Create New Ticket</h2>
            <form onSubmit={handleCreateTicket} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Title</label>
                <input
                  type="text"
                  value={newTicket.title}
                  onChange={(e) => setNewTicket({...newTicket, title: e.target.value})}
                  style={styles.input}
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Description</label>
                <textarea
                  value={newTicket.description}
                  onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                  style={{...styles.input, minHeight: '100px'}}
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Priority</label>
                <select
                  value={newTicket.priority}
                  onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
                  style={styles.input}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              
              <div style={styles.modalButtons}>
                <button type="button" onClick={() => setShowCreateModal(false)} style={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f3f4f6',
    padding: '20px',
  },
  header: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '28px',
    color: '#333',
    margin: '0 0 5px 0',
  },
  subtitle: {
    color: '#666',
    margin: 0,
  },
  logoutBtn: {
    padding: '10px 20px',
    background: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  actions: {
    marginBottom: '20px',
  },
  createBtn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  ticketsContainer: {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
  },
  noTickets: {
    textAlign: 'center',
    color: '#666',
    fontSize: '18px',
    padding: '40px',
  },
  ticketCard: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  ticketHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '15px',
  },
  ticketTitle: {
    fontSize: '20px',
    color: '#333',
    margin: 0,
    flex: 1,
  },
  badges: {
    display: 'flex',
    gap: '5px',
    flexWrap: 'wrap',
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '12px',
    color: 'white',
    fontSize: '12px',
    fontWeight: '600',
  },
  ticketDescription: {
    color: '#666',
    marginBottom: '15px',
    lineHeight: '1.5',
  },
  ticketFooter: {
    borderTop: '1px solid #e5e7eb',
    paddingTop: '15px',
  },
  ticketMeta: {
    marginBottom: '10px',
  },
  metaText: {
    fontSize: '14px',
    color: '#999',
    margin: '5px 0',
  },
  statusButtons: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  statusBtn: {
    padding: '6px 12px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '24px',
    color: '#666',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    background: 'white',
    padding: '30px',
    borderRadius: '10px',
    width: '90%',
    maxWidth: '500px',
  },
  modalTitle: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
  input: {
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
  },
  modalButtons: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end',
  },
  cancelBtn: {
    padding: '10px 20px',
    background: '#6b7280',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  submitBtn: {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
  },
};

export default Dashboard;


