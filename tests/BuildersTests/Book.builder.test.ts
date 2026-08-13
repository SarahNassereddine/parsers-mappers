import { BookBuilder } from "../../src/model/builders/Book.builder";
describe("testing BookBuilder..",()=>{
    it("should build a book",()=>{
    const bookBuilder=new BookBuilder();
    const book=bookBuilder.setAuthor("author")
               .setBookTitle("book title")
               .setFormat("format")
               .setGenre("genre")
               .setLanguage("language")
               .setPackaging("packaging")
               .setPublisher("publisher")
               .setSpecialEdition("special education")
               .build();
        expect(book).toEqual({
             author: 'author',
             bookTitle: 'book title',
             format: 'format',
             genre: 'genre',
             language: 'language',
             packaging: 'packaging',
             publisher: 'publisher',
             specialEdition: 'special education'
        });
    });
    it("should throw an error if missing properties",()=>{
        expect(()=>{
            const bookBuilder=new BookBuilder();
            bookBuilder.setAuthor("author")
               .setBookTitle("book title")
               .setFormat("format")
               .setGenre("genre")
               .build();
        }).toThrow();
    });
});
