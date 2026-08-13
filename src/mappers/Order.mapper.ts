import { IItem } from "../model/IItem";
import { OrderBuilder } from "../model/builders/Order.builder";
import { IMapper } from "./IMapper";
import { IOrder } from "../model/IOrder";

export class CSVOrderMapper implements IMapper<string[], IOrder>{
    constructor(private itemMapper:IMapper<string[],IItem>){};
    map(data:string[]):IOrder
    // considering the client will work in the same order of inputs ie id first then... if not we will search headers before, using include headers in the call of readcsv
    {
        //instead of creating new CSVCakeMapper we use DI.
        const  item: IItem=this.itemMapper.map(data);
        

        return OrderBuilder.newBuilder()
                            .setId(data[0])
                            .setQuantity(parseInt(data[(data.length-2)]))
                            .setPrice(parseInt(data[(data.length-1)])) 
                            .setItem(item)
                            .build();            
    }
    reverseMap(data: IOrder): string[] {
    // map item into string[]
    const item: string[] = this.itemMapper.reverseMap(data.getItem());

    return [
        data.getId(),
        ...item, // ...:concatenates the array.
        data.getQuantity().toString(),
        data.getPrice().toString()
    ];
}
}
export class JSONOrderMapper implements IMapper<Record<string, string>, IOrder>{
    constructor(private itemMapper:IMapper< Record<string, string> ,IItem>){}
    map(data: Record<string, string>):IOrder
    {
        const item: IItem=this.itemMapper.map(data);
        return OrderBuilder.newBuilder()
                            .setId(data["Order ID"])
                            .setQuantity(parseInt(data["Quantity"]))
                            .setPrice(parseInt(data["Price"])) 
                            .setItem(item)
                            .build();            
    }
    reverseMap(data: IOrder): Record<string, string> {
        const item: any = this.itemMapper.reverseMap(data.getItem());
        return {
            "Order ID": data.getId(),
            "Quantity": data.getQuantity().toString(),
            "Price": data.getPrice().toString(),
            ...item
        };
    }
}
export class XMLOrderMapper implements IMapper< Record<string, string[]> , IOrder>{
    constructor(private itemMapper:IMapper< Record<string, string[]> ,IItem>){}
    map(data: Record<string, string[]>):IOrder
    {
        const item: IItem=this.itemMapper.map(data);
        return OrderBuilder.newBuilder()
                            .setId(data["OrderID"][0])
                            .setQuantity(parseInt(data["Quantity"][0]))
                            .setPrice(parseInt(data["Price"][0])) 
                            .setItem(item)
                            .build();            
    }
    reverseMap(data: IOrder):  Record<string, string[]>  {
        const item: any = this.itemMapper.reverseMap(data.getItem());
        return {
            "OrderID": [data.getId()],
            "Quantity": [data.getQuantity().toString()],
            "Price": [data.getPrice().toString()],
            ...item
        };
    }
}
