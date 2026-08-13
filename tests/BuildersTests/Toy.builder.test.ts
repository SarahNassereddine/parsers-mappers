import { ToyBuilder } from "../../src/model/builders/Toy.builder";
describe("testing ToyBuilder..",()=>{
    it("should build a toy",()=>{
        const  toyBuilder=new ToyBuilder();
        const toy=toyBuilder.setAgeGroup("age")
              .setBatteryRequired("battery required")
              .setBrand("brand")
              .setEducational("educational")
              .setMaterial("material")
              .setType("type")
              .build();
        expect(toy).toEqual({
             ageGroup: 'age',
            batteryRequired: 'battery required',
            brand: 'brand',
            educational: 'educational',
            material: 'material',
            type: 'type'
        });
    });
    it("should throw an error if missing properties",()=>{
        expect(()=>{
            const toyBuilder=new ToyBuilder();
            toyBuilder.setAgeGroup("age")
              .setBatteryRequired("battery required")
              .setBrand("brand")
              .setEducational("educational")
              .build();
        }).toThrow();
    });
});