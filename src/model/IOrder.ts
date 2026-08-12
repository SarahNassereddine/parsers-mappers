<<<<<<< HEAD
import { ID } from "../repository/IRepository";
import {IdentifiableItem, IItem} from "./IItem"
=======
import {IItem} from "./IItem"
>>>>>>> ass5v1
export interface IOrder{
    getItem():IItem;
    getPrice(): number;
    getQuantity():number;
    getId():string;
}
<<<<<<< HEAD

export interface IIdentifiableOrderItem extends IOrder, ID{
    getItem(): IdentifiableItem;
}
=======
>>>>>>> ass5v1
