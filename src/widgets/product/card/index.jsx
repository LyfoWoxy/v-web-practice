import { Image, Price, Title } from '../../../entities/product/ui';
import { AddToCartButton } from '../../../features/product';

export const Card = ({ product }) => {
	return (
		<div className='product'>
			<div className='product-image'>
				<Image url={product.image} alt={product.title} />
			</div>
			<Price price={product.price} discountPrice={product.discountPrice} />
			<Title title={product.title} />
			<AddToCartButton />
		</div>
	);
};
