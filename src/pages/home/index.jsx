import { Section } from '../../widgets/product';
import { CardList } from '../../widgets/product/card-list';
import { categories } from '../../entities/product/model/types';

export const Home = () => {
	return (
		<main className='container mx-auto px-4 py-8'>
			{categories.map((category) => (
				<Section key={category.name} title={category.name}>
					<CardList products={category.products} />
				</Section>
			))}
		</main>
	);
};
