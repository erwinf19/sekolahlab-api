const { readCollection } = require('../data');
// Chat fixtures are seen from one demo user ("me"). Derived fields are computed
// from the messages so list and detail can never disagree.
const contactCard = ({ id, name, avatar_url, status }) => ({ id, name, avatar_url, status });
function view(chat, contact) {
  const last = chat.messages.at(-1);
  return {
    id: chat.id,
    contact: contactCard(contact),
    last_message: { id: last.id, sender: last.sender, text: last.text, sent_at: last.sent_at, is_read: last.is_read },
    unread_count: chat.messages.filter(message => message.sender === 'contact' && !message.is_read).length,
    is_pinned: chat.is_pinned,
    is_muted: chat.is_muted,
    updated_at: last.sent_at
  };
}
const contactsById = () => new Map(readCollection('contacts').map(contact => [contact.id, contact]));
exports.listRows = () => {
  const contacts = contactsById();
  return readCollection('chats').map(chat => view(chat, contacts.get(chat.contact_id)));
};
exports.detailRow = chat => {
  const contact = contactsById().get(chat.contact_id);
  const { last_message, ...summary } = view(chat, contact);
  return { ...summary, contact, messages: chat.messages };
};
