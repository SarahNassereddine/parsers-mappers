import {CakeBuilder} from "../../src/model/builders/Cake.builder";

describe("testing CakeBuilder..", ()=>{
    it("should build a cake",()=>{
        const cakeBuilder=new CakeBuilder();
        const cake=cakeBuilder.setType("type") 
               .setFlavor("flavor")
               .setFilling("filling")
               .setSize(15)
               .setLayers(3)
               .setFrostingType("frosting type")
               .setFrostingFlavor("frosting flavor")
               .setDecorationType("decoration type")
               .setDecorationColor("decoration color")
               .setCustomMessage("custom message")
               .setShape("shape")
               .setAllergies("Allergies")
               .setSpecialIngredients("sepecial ingrediants")
               .setPackagingType("packaging type")
               .build();
        expect(cake).toEqual({
             type: 'type',
             flavor: 'flavor',
             filling: 'filling',
             size: 15,
             layers: 3,
             frostingType: 'frosting type',
             frostingFlavor: 'frosting flavor',
             decorationType: 'decoration type',
             decorationColor: 'decoration color',
             customMessage: 'custom message',
             shape: 'shape',
             allergies: 'Allergies',
             specialIngredients: 'sepecial ingrediants',
             packagingType: 'packaging type'
        });
    });
    it("should throw an error if missing properties",()=>{
        expect(()=>{
            const cakeBuilder=new CakeBuilder();
            cakeBuilder.setType("type") 
               .setFlavor("flavor")
               .setFilling("filling")
               .build();
        }).toThrow();
    });

});
