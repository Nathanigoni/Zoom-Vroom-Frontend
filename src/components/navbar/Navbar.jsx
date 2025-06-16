import React, { useState, useEffect } from 'react';
import Button from '../button/Button';
import './navbar.css';
import logo from '../../assets/logo.png';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth/AuthContext';
import { useHistory } from 'react-router-dom';


const Navbar = () => {
	const Links = [
		{ name: 'Home', link: '#home' },
		{ name: 'About', link: '#about' },
		{ name: 'Testimonial', link: '#testimonial' },
		{ name: 'Faq', link: '#faq' },
	];

	const { isLoggedIn, logout } = useAuth(); // Access the login state and logout function

	const authToken = localStorage.getItem('authToken');

	const [open, setOpen] = useState(false);
	const [showNavbar, setShowNavbar] = useState(false);
	const [isIconClicked, setIsIconClicked] = useState(false);
	const history = useHistory();

	const redirectToLoginPage = () => {
		// Redirect to the login page
		history.push('/signup');

		// Reload the page
		window.location.reload();
	}
	useEffect(() => {
		const handleScroll = () => {
			const scrollPosition = window.pageYOffset;
			if (scrollPosition > 500) {
				setShowNavbar(true);
			} else {
				setShowNavbar(false);
			}
		};
		window.addEventListener('scroll', handleScroll);
		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	useEffect(() => {
		if (isIconClicked) {
			document.body.classList.add('grey-bg');
		} else {
			document.body.classList.remove('grey-bg');
		}
	}, [isIconClicked]);

	const handleIconClick = () => {
		if (window.matchMedia("(max-width: 768px)").matches) {
			setIsIconClicked(!isIconClicked);
			setOpen(!open);
		}
	};

	const handleLinkClick = (fromButton) => {
		window.scrollTo({
			top: 0,
			left: 0,
		});
		if (fromButton) {
			setIsIconClicked(false);
			setOpen(false);
		}
	};

	return (
		<div className={`navbar__ w-full top-0 left-0 fixed ${showNavbar ? ' shadow-md ' : ''} ${open ? 'shadow_' : 'shadow-md'}`}>
			<div className="nav__ md:flex items-center justify-between bg-white py-4 md:px-52 px-7">
				<div className="font-bold text-2xl cursor-pointer flex items-center">
					<Link to="/" onClick={handleLinkClick}>
						<img src={logo} alt="logo" />
					</Link>
				</div>
				<div onClick={handleIconClick} className="text-3xl right-8 top-6 cursor-pointer md:hidden">
					<ion-icon name={open ? 'close' : 'menu'}></ion-icon>
				</div>
				<div className={`nav md:flex md:items-center md:pb-0 pb-8 absolute md:static bg-white md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 fast-ease-in ${open ? 'top-16 pt-8' : 'top-[-490px] '}`}>
					<ul className="nav-ul">
						{Links.map((link) => (
							<li onClick={() => handleLinkClick(false)} key={link.name} className="md:ml-8 text-xl md:my-0 mb-7 relative">
								{link.link.startsWith('http') ? (
									<a href={link.link} className="text-gray-800 hover:text-gray-400 duration-500" target="_blank" rel="noopener noreferrer">
										{link.name}
									</a>
								) : (
									<Link to={link.link} className="text-gray-800 hover:text-gray-400 duration-500" onClick={() => handleLinkClick(true)}>
										{link.name}
									</Link>
								)}
								<div className="hover-circle"></div>
							</li>
						))}
					</ul>

					<div class="flex gap-4 items-center justify-center md:justify-end">
						{isLoggedIn || authToken ? (
							<div className="relative group">
								<Button myClass={"login-btn-link"} clickAction={() => { logout(); handleLinkClick(true); }} link="./signup" className="login-btn" text="Log out" />

								{/* Dropdown on hover */}
								<div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50">
									<Link
										to="/dashboard"
										className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
										onClick={handleLinkClick}
									>
										Dashboard
									</Link>
									<Link
										to="/profile"
										className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
										onClick={handleLinkClick}
									>
										Profile
									</Link>
								</div>
							</div>

						) : (
							<>
								<Button myClass={"login-btn-link"} clickAction={() => {
									handleLinkClick(true);
								}} link="/" className="login-btn download-btn" text="Download App" />
								<Button myClass={"login-btn-link"} clickAction={() => {
									handleLinkClick(true); redirectToLoginPage()
								}} link="./signup" className="login-btn" text="Log in" />
							</>
						)}

					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
