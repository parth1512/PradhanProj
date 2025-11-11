import React from 'react';
import './ContactsList.css';

const ContactsList = ({ contacts, onEdit, onDelete }) => {
  if (contacts.length === 0) {
    return (
      <div className="empty-contacts">
        <p>No emergency contacts yet.</p>
        <p>Add your first contact to get started.</p>
      </div>
    );
  }

  return (
    <div className="contacts-list">
      {contacts.map((contact) => (
        <div key={contact._id} className="contact-card">
          <div className="contact-info">
            <h3>{contact.name}</h3>
            <p className="contact-phone">📞 {contact.phone}</p>
            {contact.email && (
              <p className="contact-email">✉️ {contact.email}</p>
            )}
            {contact.relationship && (
              <p className="contact-relationship">{contact.relationship}</p>
            )}
            {contact.isPrimary && (
              <span className="primary-badge">Primary</span>
            )}
          </div>
          <div className="contact-actions">
            <button
              className="edit-button"
              onClick={() => onEdit(contact)}
            >
              Edit
            </button>
            <button
              className="delete-button"
              onClick={() => onDelete(contact._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactsList;

