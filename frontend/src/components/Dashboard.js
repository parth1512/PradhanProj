import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { contactsAPI, sosAPI } from '../utils/api';
import SOSButton from './SOSButton';
import ContactsList from './ContactsList';
import AddContactModal from './AddContactModal';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      console.log('📇 [Dashboard] Loading emergency contacts...');
      const response = await contactsAPI.getAll();
      setContacts(response.data);
      console.log(`✅ [Dashboard] Loaded ${response.data.length} emergency contact(s)`);
      if (response.data.length > 0) {
        console.log('📇 [Dashboard] Contacts list:');
        response.data.forEach((contact, index) => {
          console.log(`   ${index + 1}. ${contact.name} - ${contact.phone}${contact.isPrimary ? ' (Primary)' : ''}`);
        });
      } else {
        console.warn('⚠️ [Dashboard] No emergency contacts found. Add contacts to use SOS feature.');
      }
    } catch (error) {
      console.error('❌ [Dashboard] Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = () => {
    setEditingContact(null);
    setShowAddModal(true);
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setShowAddModal(true);
  };

  const handleDeleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await contactsAPI.delete(id);
        loadContacts();
      } catch (error) {
        console.error('Error deleting contact:', error);
        alert('Failed to delete contact');
      }
    }
  };

  const handleContactSaved = () => {
    setShowAddModal(false);
    loadContacts();
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Saheli</h1>
          <button className="logout-button" onClick={logout}>
            Logout
          </button>
        </div>
        <p className="welcome-text">Welcome, {user?.name}</p>
      </header>

      <main className="dashboard-main">
        <div className="sos-section">
          <SOSButton contacts={contacts} />
        </div>

        <div className="contacts-section">
          <div className="section-header">
            <h2>Emergency Contacts</h2>
            <button className="add-button" onClick={handleAddContact}>
              + Add Contact
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading contacts...</div>
          ) : (
            <ContactsList
              contacts={contacts}
              onEdit={handleEditContact}
              onDelete={handleDeleteContact}
            />
          )}
        </div>
      </main>

      {showAddModal && (
        <AddContactModal
          contact={editingContact}
          onClose={() => setShowAddModal(false)}
          onSave={handleContactSaved}
        />
      )}
    </div>
  );
};

export default Dashboard;

