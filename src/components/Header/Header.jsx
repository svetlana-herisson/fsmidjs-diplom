import "./Header.css"
export default function Header () {
  return (
    <header className="header">
      <h1 className="header-text">Пользователи</h1>
      <button className="add-user-btn">Добавить пользователя</button>
    </header>
  );
}