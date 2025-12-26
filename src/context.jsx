import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

const AppContextProvider = ({ children }) => {
	const [movies, setMovies] = useState([]);
	const [searchTerm, setSearchTerm] = useState("");
	const [favoriteMovies, setFavoriteMovies] = useState(
		JSON.parse(localStorage.getItem("favoriteMovies")) ?? []
	);
	const [selectedMovie, setSelectedMovie] = useState(null);

	useEffect(() => {
	const fetchMoviesWithPost = async () => {
		try {
			const response = await fetch('http://localhost:2025/media/movies', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'accept': 'text/plain',
				},
				body: JSON.stringify({}),
			});

			if (!response.ok) {
				const errorText = await response.text();
				console.error('Error response:', errorText);
				throw new Error(`HTTP ${response.status}: ${errorText}`);
			}

			const data = await response.json();
			setMovies(data);
		} catch (err) {
			console.error('Ошибка при получении фильмов:', err);
		}
	};
	fetchMoviesWithPost();
}, [searchTerm]);

	return (
		<AppContext.Provider
			value={{
				movies,
				setMovies,
				searchTerm,
				setSearchTerm,
				selectedMovie,
				setSelectedMovie,
				favoriteMovies,
				setFavoriteMovies,
			}}
		>
			{children}
		</AppContext.Provider>
	);
};

export const useAppContext = () => useContext(AppContext);

export default AppContextProvider;
