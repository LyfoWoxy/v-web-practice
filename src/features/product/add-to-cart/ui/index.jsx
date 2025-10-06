import { useState } from 'react';

export const AddToCartButton = () => {
	const [isInCart, setIsInCart] = useState(false);

	const handleClick = () => {
		setIsInCart(!isInCart);
	};

	return (
		<button
			onClick={handleClick}
			className={`mt-2 rounded px-4 py-2 transition-colors ${
				isInCart
					? 'bg-green-600 text-white hover:bg-green-700'
					: 'bg-blue-600 text-white hover:bg-blue-700'
			}`}
		>
			{isInCart ? 'В корзине' : 'Добавить в корзину'}
		</button>
	);
};
