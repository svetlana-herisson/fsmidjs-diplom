import { useState, useMemo } from "react";
import UserRow from "./UserRow";
import "./UserTable.css";
import UserFilter from "./UserFilter";
import { ChevronsLeft, ChevronsRight } from "lucide-react";

export default function UserTable({ users }) {
  const [filter, setFilter] = useState('Все');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  // Фильтрация пользователей по роли
  const filteredUsers = useMemo(() => {
    if (filter === 'Все') {
      return users;
    }
    return users.filter(user => user.role === filter);
  }, [users, filter]);

  const totalPages = useMemo(() => Math.ceil(filteredUsers.length / usersPerPage), [filteredUsers, usersPerPage]);

  const getPageRange = (totalPages, currentPage) => {
    const MAX_VISIBLE_PAGES = 4;

    if (totalPages <= MAX_VISIBLE_PAGES) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [];

    pages.push(1);

    if (currentPage - 1 > 2) {
      pages.push('...');
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (totalPages - currentPage > 2) {
      pages.push('...');
    }

    if (pages[pages.length - 1] !== totalPages) {
      pages.push(totalPages);
    }

    return pages;
  };

  const pageRange = getPageRange(totalPages, currentPage);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handleFilterChange = (selectedFilter) => {
    setFilter(selectedFilter);
  };

  return (
    <div>
      <UserFilter onFilterChange={handleFilterChange} />
      <table className="user-table">
        <thead style={{ backgroundColor: '#D6EAD8', color: '#93A497' }}>
          <tr>
            <th className="th-table" style={{ width: "46px", textAlign: "center" }}>ID</th>
            <th className="th-table">ФИО / Контакты</th>
            <th className="th-table">Последняя активность</th>
            <th className="th-table">Активные брони</th>
            <th className="th-table">Роль</th>
            <th className="th-table" style={{ width: "100px", textAlign: "center" }}>Чат</th>
          </tr>
        </thead>
        <tbody className="tbody-users">
          {currentUsers.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </tbody>
      </table>
      <div className="pagination-controls">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="pagination-btn"
        >
          <ChevronsLeft size={24} />
        </button>

        <div className="page-numbers">
          {pageRange.map(number => (
            <button
              key={number}
              onClick={() => typeof number === 'number' && setCurrentPage(number)}
              className={`page-number ${currentPage === number ? 'active-page' : ''}`}
              disabled={typeof number === 'string'}
            >
              {number}
            </button>
          ))}
        </div>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="pagination-btn"
        >
          <ChevronsRight size={24} />
        </button>
      </div>
    </div>
  );
}
