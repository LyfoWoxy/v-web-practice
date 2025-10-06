import { Card } from '../card';

export const CardList = ({ products }) => {
	return (
		<div className='products-row'>
			{products.map((product) => (
				<Card key={product.id} product={product} />
			))}
		</div>
	);
};
