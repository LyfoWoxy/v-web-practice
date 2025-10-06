export const Price = ({ price, discountPrice }) => {
	const formatPrice = (p) => p + '₽';

	return (
		<div className='inline-flex gap-1'>
			{price && discountPrice ? (
				<>
					<p className='text-base font-semibold'>{formatPrice(discountPrice)}</p>
					<p className='text-xs text-gray-500 line-through'>{formatPrice(price)}</p>
				</>
			) : (
				<p className='text-base font-semibold'>{formatPrice(price || discountPrice)}</p>
			)}
		</div>
	);
};
