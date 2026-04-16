import { BookOpen, ContactRound, MessageSquare, UserRound } from 'lucide-react';
import './UserTable.css';

export default function UserRow({ user }) {
  const roleIcons = {
    'Администратор': <ContactRound key="admin" />,
    'Библиотекарь': <BookOpen key="librarian" />,
    'Клиент': <UserRound key="client" />,
  };

  const handleChatClick = (userId) => {
  console.log('Открыть чат с пользователем:', userId);
  // Здесь логика открытия чата
  };

  return (
    <tr className="tr-table-users">
      <td className="td-table-users th-table-id">{user.id}</td>
      <td>
        <strong className="td-table-users th-table-fio">{user.fio}</strong>
        <br />
        <span className="email-text">{user.phone}</span>
        <br />
        <span className="email-text">{user.email}</span>
      </td>
      <td className="td-table-users" style={{ textAlign : 'center' }}>{user.lastActivity}</td>
      <td className="td-table-users" style={{ textAlign : 'center' }}>{user.activeBookings}</td>
      <td className="td-table-users" style={{ textAlign : 'center', width: "65px"}}>
        <span>
          {roleIcons[user.role] || 'Неизвестная роль'}
          <span style={{ display: 'none' }}>{user.role}</span>
        </span>
      </td>
      <td className="td-table-users" style={{ textAlign : 'center', width: "100px"}}>
        <div className="chat-button-container">
          <button
            className={`chat-button ${user.hasNotification ? 'has-notification' : ''}`}
            onClick={() => handleChatClick(user.id)}
          >
            <MessageSquare size={24} />
          </button>
          {user.hasNotification && <div className="notification-dot"></div>}
        </div>
      </td>
    </tr>
  );
}
