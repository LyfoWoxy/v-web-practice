import { Header, Footer } from '../../widgets/layout';

export const Layout = ({ children }) => {
	return (
		<div className='flex min-h-screen flex-col'>
			<Header />
			<main className='container mx-auto flex-grow px-4 py-6'>{children}</main>
			<Footer />
		</div>
	);
};
