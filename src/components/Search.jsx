import { InputGroup, InputLeftElement, Input } from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import { useAppContext } from "../context";

const Search = () => {
	const { searchTerm, setSearchTerm } = useAppContext();

	return (
		<InputGroup marginBottom={4}>
			<InputLeftElement>
				<SearchIcon />
			</InputLeftElement>
			<Input
				type="text"
				placeholder="Введите название фильма"
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
			/>
		</InputGroup>
	);
};

export default Search;
