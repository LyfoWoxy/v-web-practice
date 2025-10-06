export const Image = ({ url, alt }) => {
	return (
		<div className='aspect-[4/3] overflow-hidden rounded-md'>
			<img src={url} alt={alt} className='h-full w-full object-cover' />
		</div>
	);
};
