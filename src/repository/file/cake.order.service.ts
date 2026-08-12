import { CSVOrderMapper } from "../../mappers/Order.mapper";
import { IOrder } from "../../model/IOrder";
import { parseCSV, writeCSVFile } from "../../parsers/csvParser";
import { OrderRepository } from "./order.service"
import { CSVCakeMapper } from "../../mappers/Cake.mapper";

export class CakeOrderRepository extends OrderRepository{
    private mapper=new CSVOrderMapper(new CSVCakeMapper());
    constructor(private readonly filePath:string){
        super();
    }
    protected async load(): Promise<IOrder[]>{
        //read 2D string from the file
        //convert the string [] into an object
        //const mapper=new CSVOrderMapper(new CSVCakeMapper);
        //return the list of objects

        const orderStrings = await parseCSV(this.filePath);
    const orders: IOrder[] = orderStrings.slice(1).map((orderStringList) => {
        return this.mapper.map(orderStringList);
    });

    return orders;
        
    }
    protected async save(orders: IOrder[]):Promise<void>{
        //generate the list of headers
         const header = [
        "id", "Type", "Flavor", "Filling", "Size", "Layers",
        "Frosting Type", "Frosting Flavor", "Decoration Type",
        "Decoration Color", "Custom Message", "Shape", "Allergies",
        "Special Ingredients", "Packaging Type", "Price", "Quantity"
    ];
    //convert the orders into 2d string
   const rawItems = orders.map(order => this.mapper.reverseMap(order));
    //parse,write
    await writeCSVFile(this.filePath, [header, ...rawItems]);
   }
    }
    
