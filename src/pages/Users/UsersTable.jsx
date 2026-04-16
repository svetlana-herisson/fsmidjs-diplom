import Header from "../../components/Header/Header";
import SearchBar from "../../components/SearchBar/SearchBar";
import Sidebar from "../../components/Sidebar/Sidebar";
import UserTable from "../../components/UserTable/UserTable";
import { useState } from "react";

const UsersTable = () => {
      const [users, setUsers] = useState([
    { id: 11, fio: 'Иванов Сергей Петрович', phone: '+79002234567', email: 'sergey.ivanov@example.com', lastActivity: '04.09.2022', activeBookings: 0, role: 'Администратор' },
    { id: 12, fio: 'Смирнова Анна Викторовна', phone: '+79012345678', email: 'annasmimova@example.com', lastActivity: '10.11.2024', activeBookings: 1, role: 'Библиотекарь' },
    { id: 13, fio: 'Кузнецов Дмитрий Олегович', phone: '+79023456789', email: 'd.kuznetsov@example.com', lastActivity: '23.08.2025', activeBookings: 2, role: 'Клиент' }
]);

  const [filteredUsers, setFilteredUsers] = useState(users);

  const handleSearch = (query) => {
    if (!query) {
      setFilteredUsers(users);
      return;
    }

    const lowerQuery = query.toLowerCase();

    const filteredUsers = users.filter(user => {
      return (
        user.fio.toLowerCase().includes(lowerQuery) ||
        user.id.toString().includes(lowerQuery) ||
        user.phone.toLowerCase().includes(lowerQuery) ||
        user.email.toLowerCase().includes(lowerQuery)
      );
    });
    setFilteredUsers(filteredUsers);
  };

  return (
    <div className="users-list">
      <Sidebar />
      <main>
        <Header />
        <SearchBar onSearch={handleSearch} />
        {/* Передаём отфильтрованный список */}
        <UserTable users={filteredUsers} />
      </main>
    </div>
  );
}

export default UsersTable;