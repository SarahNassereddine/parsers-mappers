import { ToyBuilder } from "../model/builders/Toy.builder";
import { Toy } from "../model/toy.model";
import { IMapper } from "./IMapper";

<<<<<<< HEAD
export class XMLToyMapper implements IMapper<{ [key: string]: string },Toy>{
    map(data:{ [key: string]: string }):Toy{
        return ToyBuilder.newBuilder()
                         .setAgeGroup(data.AgeGroup)
                         .setBatteryRequired(data.BatteryRequired)
                         .setBrand(data.Brand)
                         .setEducational(data.Educational)
                         .setMaterial(data.Material)
                         .setType(data.Type)
                         .build();
    }
    reverseMap(data: Toy): { [key: string]: string }{
        return {
        "Type": data.getType(),
        "AgeGroup": data.getAgeGroup(),
        "Brand":data.getBrand(),
        "Material": data.getMaterial(),
        "BatteryRequired":data.getBatteryRequired(),
        "Educational":data.getEducational(),
        }
    }
}
=======
export class XMLToyMapper implements IMapper< Record<string, string[]>,Toy>{
    //data will be any and not a toy due to difference of naming headers

    map(data:  Record<string, string[]>): Toy {
        return ToyBuilder.newBuilder()
                         .setAgeGroup(data.AgeGroup[0])
                         .setBatteryRequired(data.BatteryRequired[0])
                         .setBrand(data.Brand[0])
                         .setEducational(data.Educational[0])
                         .setMaterial(data.Material[0])
                         .setType(data.Type[0])
                         .build();
    }

    reverseMap(data: Toy): Record<string, string[]> {
        return {
            "Type": [data.getType()],
            "AgeGroup": [data.getAgeGroup()],
            "Brand": [data.getBrand()],
            "Material": [data.getMaterial()],
            "BatteryRequired": [data.getBatteryRequired()],
            "Educational": [data.getEducational()],
        };
    }
}
>>>>>>> ass5v1
