import { BookBuilder } from "../model/builders/Book.builder";
import { Book } from "../model/book.model";
import { IMapper } from "./IMapper";
<<<<<<< HEAD
export class JSONBookMapper implements IMapper<any, Book> {
    map(data: { [key: string]: string }): Book {
        
        return BookBuilder.newBuilder()
            .setBookTitle(data["Book Title"]) // to adapt headers in json headers(+[] to handle spaces)
            .setAuthor(data["Author"])
            .setGenre(data["Genre"]) 
=======

export class JSONBookMapper implements IMapper<Record<string, string>, Book> {
    map(data: Record<string, string>): Book {
        return BookBuilder.newBuilder()
            .setBookTitle(data["Book Title"]) // to adapt headers in json headers(+[] to handle spaces)
            .setAuthor(data["Author"])
            .setGenre(data["Genre"])
>>>>>>> ass5v1
            .setFormat(data["Format"])
            .setLanguage(data["Language"])
            .setPublisher(data["Publisher"])
            .setSpecialEdition(data["Special Edition"])
            .setPackaging(data["Packaging"])
            .build();
    }

<<<<<<< HEAD
    reverseMap(book: Book): { [key: string]: string } {
=======
    reverseMap(book: Book): Record<string, string> {
>>>>>>> ass5v1
        return {
            "Book Title": book.getBookTitle(),
            "Author": book.getAuthor(),
            "Genre": book.getGenre(),
            "Format": book.getFormat(),
            "Language": book.getLanguage(),
            "Publisher": book.getPublisher(),
            "Special Edition": book.getSpecialEdition(),
            "Packaging": book.getPackaging()
        };
    }
}
<<<<<<< HEAD

=======
>>>>>>> ass5v1
