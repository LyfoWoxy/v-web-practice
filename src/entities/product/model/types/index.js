export const createProduct = (id, title, price, discountPrice, image) => ({
	id,
	title,
	price,
	discountPrice,
	image,
});

export const createCategory = (name, products) => ({
	name,
	products,
});

export const categories = [
	createCategory('Худи', [
		createProduct('худи-1', 'Худи 1', 84990, 79990, '1.jpg'),
		createProduct('худи-2', 'Худи 2', 74990, 69990, '2.jpg'),
		createProduct('худи-1', 'Худи 1', 84990, 79990, '1.jpg'),
		createProduct('худи-2', 'Худи 2', 74990, 69990, '2.jpg'),
		createProduct('худи-1', 'Худи 1', 84990, 79990, '1.jpg'),
		createProduct('худи-2', 'Худи 2', 74990, 69990, '2.jpg'),
	]),
	createCategory('Шорты', [
		createProduct('шорты-1', 'Шорты 1', 149990, 129990, '3.jpg'),
		createProduct('шорты-2', 'Шорты 2', 99990, 89990, '4.jpg'),
	]),
];
