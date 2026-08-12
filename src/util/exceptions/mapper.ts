
import { parseCSV } from "../../parsers/csvParser";
import { CSVCakeMapper } from "../../mappers/Cake.mapper";
import logger from "../../logger/logger";
import { CSVOrderMapper, JSONOrderMapper, XMLOrderMapper } from "../../mappers/Order.mapper";

import { parseJSON } from "../../parsers/jsonParser";
import { parseXml } from "../../parsers/xmlParser";
import { JSONBookMapper } from "../../mappers/Book.mapper";
import { XMLToyMapper } from "../../mappers/Toy.mapper";


async function main(){
    
    const csvdata=(await parseCSV("src/data/cake orders.csv")).slice(1); // remove headers
    const jsondata= await parseJSON<Record<string, string>[]>("src/data/book orders.json");
    const xmldata= await parseXml<{ data: { row: Record<string, string[]>[] } }>("src/data/toy orders.xml");

    const CakeMapper=new CSVCakeMapper();
    const BookMapper=new JSONBookMapper();
    const ToyMapper=new XMLToyMapper();
    
    const CakeOrderMapper=new CSVOrderMapper(CakeMapper);
    const BookOrderMapper=new JSONOrderMapper(BookMapper);
    const ToyOrderMapper=new XMLOrderMapper(ToyMapper);

    const CSVorders= csvdata.map(row=>CakeOrderMapper.map(row));
    const JSONorders= jsondata.map(row=>BookOrderMapper.map(row));


    const xmlRows = xmldata.data.row;
    const XMLorders = xmlRows.map(row => ToyOrderMapper.map(row));

    logger.info("list of CSV orders: \n %o", CSVorders);
    logger.info("list of JSON orders: \n %o", JSONorders);
    logger.info("list of XML orders: \n %o", XMLorders);

}
    
//main();

