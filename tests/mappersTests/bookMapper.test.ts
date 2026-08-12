import { JSONBookMapper } from "../../src/mappers/Book.mapper";
import { Book } from "../../src/model/book.model";

// Adjust the two import paths above to match your actual project structure
// if this test file does not live in a `mappers/__tests__` folder.

describe("JSONBookMapper", () => {
    const mapper = new JSONBookMapper();

    const validJsonData: Record<string, string> = {
        "Book Title": "1984",
        "Author": "George Orwell",
        "Genre": "Dystopian",
        "Format": "Hardcover",
        "Language": "English",
        "Publisher": "Secker & Warburg",
        "Special Edition": "First Edition",
        "Packaging": "Standard Wrap"
    };

    describe("map()", () => {
        it("should correctly map valid JSON data to a Book instance", () => {
            const book = mapper.map(validJsonData);

            expect(book).toBeInstanceOf(Book);
            expect(book.getBookTitle()).toBe("1984");
            expect(book.getAuthor()).toBe("George Orwell");
            expect(book.getGenre()).toBe("Dystopian");
            expect(book.getFormat()).toBe("Hardcover");
            expect(book.getLanguage()).toBe("English");
            expect(book.getPublisher()).toBe("Secker & Warburg");
            expect(book.getSpecialEdition()).toBe("First Edition");
            expect(book.getPackaging()).toBe("Standard Wrap");
        });

        it("should throw an error when a required field is missing", () => {
            const incompleteData = { ...validJsonData };
            delete (incompleteData as any)["Author"];

            expect(() => mapper.map(incompleteData)).toThrow();
        });

        it("should throw an error when data is an empty object", () => {
            expect(() => mapper.map({})).toThrow();
        });
    });

    describe("reverseMap()", () => {
        it("should correctly convert a Book instance back to its JSON representation", () => {
            const book = mapper.map(validJsonData);
            const result = mapper.reverseMap(book);

            expect(result).toEqual(validJsonData);
        });

        it("should be a lossless round trip (map -> reverseMap -> map)", () => {
            const book = mapper.map(validJsonData);
            const reversed = mapper.reverseMap(book);
            const remapped = mapper.map(reversed);

            expect(remapped).toEqual(book);
        });
    });
});