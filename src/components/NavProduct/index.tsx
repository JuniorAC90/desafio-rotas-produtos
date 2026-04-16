import { NavLink } from 'react-router-dom';
import './styles.css';

export default function NavProduct() {
    return (
        <nav className='prd-menu-products'>
            <NavLink to="computers">
                <span className='prd-nav-item'>Computadores</span>
            </NavLink>
            <NavLink to="electronics">
                <span className='prd-nav-item'>Eletrônicos</span>
            </NavLink>
            <NavLink to="books">
                <span className='prd-nav-item'>Livros</span>
            </NavLink>
        </nav>
    );
}