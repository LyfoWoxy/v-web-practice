export const Footer = () => {
	return (
		<footer className='footer'>
			<div className='fthings hide-on-mobile'>
				<span>Магазин © 2025</span>
				<a href='#' className='a1 ml-4'>
					Политика и безопасность
				</a>
				<a href='#' className='a1 ml-4'>
					Cookie
				</a>
			</div>

			<div className='buttons hide-on-desktop flex w-full justify-around'>
				<button className='icon-btn'>
					<i className='fas fa-home'></i>
				</button>
				<button className='icon-btn'>
					<i className='fas fa-shopping-cart'></i>
				</button>
				<button className='icon-btn'>
					<i className='fas fa-heart'></i>
				</button>
			</div>
		</footer>
	);
};
