import "./Sidebar.css"
import avatarImg from '../../images/avatars/avatar 2.svg'
import { Home, Settings, Users, LogOut, LibraryBig } from "lucide-react"
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="avatar">
        <img className="avatar-img" src= { avatarImg } alt="Аватар пользователя" />
        <h3 className="greeting-h">Привет, Константин!</h3>
      </div>
      <nav>
        <ul className="ul-menu">
          <li>
            <Home size={24} style={{ marginRight: '16px'}} />
            <a className="li-menu" href="#">Главная</a>
          </li>
          <li className="active">
            <Users size={24} style={{ marginRight: '16px' }} />
            Пользователи<a className="li-menu" href="#"></a>
          </li>
          <li>
            <LibraryBig size={24} style={{ marginRight: '16px' }} />
            <a className="li-menu" href="#">Библиотека</a>
          </li>
          <li>
            <Settings size={24} style={{ marginRight: '16px' }} />
            <a className="li-menu" href="#">Настройки</a>
          </li>
        </ul>
      </nav>
      <button className="exit-button"><LogOut size={18} style={{ marginRight: '16', }}/>Выход</button>
      <h1 className="logo">ЛОГО</h1>
    </aside>
  )
}