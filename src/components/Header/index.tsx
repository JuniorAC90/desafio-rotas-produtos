import './styles.css';
import homeIcon from '../../assets/home.svg';
import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <div className="container">
                <div className='prd-menu-header'>
                    <nav>
                        <NavLink to="/home">
                            <span className='prd-nav-item'>Início</span>
                        </NavLink>
                        <NavLink to="/products">
                            <span className='prd-nav-item'>Produtos</span>
                        </NavLink>
                        <NavLink to="/about">
                            <span className='prd-nav-item'>Sobre nós</span>
                        </NavLink>
                    </nav>
                    <div>
                        <NavLink to="/home">
                            <img src={homeIcon} alt="Home" />
                        </NavLink>
                    </div>
                </div>
            </div>
        </header>
    )
}