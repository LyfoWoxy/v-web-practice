export const Header = () => {
	return (
		<header className='flex items-center justify-between p-4 shadow-md'>
			<div className='hide-on-mobile'>
				<button className='icon-btn' aria-label='Главная'>
					<i className='fas fa-home'></i>
				</button>
			</div>

			<div className='mx-5 flex-1'>
				<input
					type='text'
					placeholder='Поиск...'
					className='w-full rounded-md border border-gray-300 p-2'
				/>
			</div>

			<div className='hide-on-mobile flex'>
				<button className='icon-btn mx-2' aria-label='Корзина'>
					<i className='fas fa-shopping-cart'></i>
				</button>
				<button className='icon-btn mx-2' aria-label='Избранное'>
					<i className='fas fa-heart'></i>
				</button>
			</div>
		</header>
	);
};
